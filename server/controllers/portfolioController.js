
import mongoose from "mongoose";

import Portfolio from "../models/Portfolio.js";
import MediaAsset from "../models/MediaAsset.js";
import User from "../models/User.js";
import RefreshSession from "../models/RefreshSession.js";

/* =====================================================
   HELPERS
===================================================== */

const cleanUsername = (username = "") => {
  return String(username)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");
};

const fail = (status, message, code = null) => {
  throw Object.assign(new Error(message), {
    status,
    code,
  });
};

/* =====================================================
   SECURE ACCOUNT WRITE FENCE

   Coordinates portfolio writes with:
   - Account deletion
   - Media registration
   - Account token version changes
===================================================== */

const acquireAccountWriteFence = async (
  authUser,
  session
) => {
  if (
    !mongoose.isValidObjectId(authUser?.id) ||
    !mongoose.isValidObjectId(authUser?.sessionId) ||
    !Number.isInteger(authUser?.tokenVersion)
  ) {
    fail(
      401,
      "Authentication required.",
      "SESSION_REVOKED"
    );
  }

  if (!session?.inTransaction()) {
    throw new Error(
      "An active database transaction is required."
    );
  }

  /* VERIFY ACCOUNT AND ACQUIRE WRITE FENCE */

  const accountWrite = await User.updateOne(
    {
      _id: authUser.id,
      tokenVersion: authUser.tokenVersion,
    },
    {
      $inc: {
        __v: 1,
      },
    },
    {
      session,
      timestamps: false,
    }
  );

  if (accountWrite.matchedCount !== 1) {
    fail(
      401,
      "Your account or session is no longer available.",
      "SESSION_REVOKED"
    );
  }

  /* VERIFY ACTIVE LOGIN SESSION */

  const activeSession = await RefreshSession.exists({
    _id: authUser.sessionId,
    user: authUser.id,
    tokenVersion: authUser.tokenVersion,
    revokedAt: null,
    expiresAt: {
      $gt: new Date(),
    },
  }).session(session);

  if (!activeSession) {
    fail(
      401,
      "Your session has expired. Please sign in again.",
      "SESSION_REVOKED"
    );
  }
};

/* =====================================================
   VALIDATE PORTFOLIO ID
===================================================== */

const validatePortfolioId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    fail(400, "Invalid portfolio ID.");
  }
};

/* =====================================================
   EXTRACT PORTFOLIO IMAGES
===================================================== */

const imageEntries = (data = {}) => [
  {
    url: data.profileImage,
    kind: "profile",
  },

  ...(Array.isArray(data.projects)
    ? data.projects
    : []
  ).map((project) => ({
    url: project?.image,
    kind: "project",
  })),
];

/* =====================================================
   PROTECT PORTFOLIO IMAGE REFERENCES
===================================================== */

const protectImages = async (
  data,
  userId,
  existingPortfolio,
  session
) => {
  const previous = imageEntries(
    existingPortfolio || {}
  );

  const current = imageEntries(data);

  for (const { url, kind } of current) {
    if (url === "" || url == null) {
      continue;
    }

    if (typeof url !== "string") {
      fail(400, "Invalid image value.");
    }

    /* VERIFY OWNERSHIP AND PROTECT ASSET */

    const asset = await MediaAsset.findOneAndUpdate(
      {
        url,
        user: userId,
        kind,

        state: {
          $ne: "deleting",
        },
      },
      {
        $set: {
          lastUsedAt: new Date(),
          state: "active",
          retryAt: null,
        },
      },
      {
        session,
        new: true,
      }
    );

    if (asset) {
      continue;
    }

    /* BLOCK UNAUTHORIZED OR DELETING ASSETS */

    const registeredAsset = await MediaAsset.exists({
      url,
    }).session(session);

    if (registeredAsset) {
      fail(
        400,
        "Image unavailable or unauthorized. Please upload it again."
      );
    }

    /* PRESERVE EXISTING LEGACY IMAGES */

    const isExistingImage = previous.some(
      (image) =>
        image.url === url &&
        image.kind === kind
    );

    if (!isExistingImage) {
      fail(
        400,
        "Invalid image. Please upload the image through DevFolio-AI."
      );
    }
  }

  /* IDENTIFY REMOVED IMAGES */

  const removed = previous.filter(
    (image) =>
      typeof image.url === "string" &&
      image.url &&
      !current.some(
        (item) => item.url === image.url
      )
  );

  /* START CLEANUP GRACE PERIOD */

  if (removed.length > 0) {
    await MediaAsset.updateMany(
      {
        user: userId,

        url: {
          $in: removed.map(
            (image) => image.url
          ),
        },

        state: {
          $ne: "deleting",
        },
      },
      {
        $set: {
          lastUsedAt: new Date(),
        },
      },
      {
        session,
      }
    );
  }
};

/* =====================================================
   PORTFOLIO ERROR HANDLER
===================================================== */

const handleWriteError = (
  res,
  error,
  fallbackMessage = "Failed to save portfolio."
) => {
  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message:
        "This username is already being used.",
    });
  }

  if (
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status <= 499
  ) {
    return res.status(error.status).json({
      success: false,
      message: error.message,

      ...(error.code
        ? { code: error.code }
        : {}),
    });
  }

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid portfolio data.",
    });
  }

  console.error(
    "Portfolio write error:",
    error.code || error.name
  );

  return res.status(500).json({
    success: false,
    message: fallbackMessage,
  });
};

/* =====================================================
   PREPARE PORTFOLIO DATA
===================================================== */

const getPortfolioData = (body = {}) => ({
  username: cleanUsername(body.username),

  theme: body.theme || "professional",

  fullName:
    typeof body.fullName === "string"
      ? body.fullName.trim()
      : "",

  title: body.title || "",
  email: body.email || "",
  phone: body.phone || "",

  github: body.github || "",
  linkedin: body.linkedin || "",
  website: body.website || "",

  profileImage: body.profileImage || "",

  about: body.about || "",
  objective: body.objective || "",

  experiences: Array.isArray(body.experiences)
    ? body.experiences
    : [],

  skills: body.skills || {
    languages: [],
    frontend: [],
    backend: [],
    database: [],
    tools: [],
  },

  projects: Array.isArray(body.projects)
    ? body.projects
    : [],

  education: Array.isArray(body.education)
    ? body.education
    : [],

  certificates: Array.isArray(body.certificates)
    ? body.certificates
    : [],

  leetcode: body.leetcode || "",
  hackerrank: body.hackerrank || "",
  codechef: body.codechef || "",
  codeforces: body.codeforces || "",

  twitter: body.twitter || "",
  instagram: body.instagram || "",

  published: body.published === true,

  searchIndexable:
    body.published === true &&
    body.searchIndexable === true,
});

/* =====================================================
   CREATE PORTFOLIO
===================================================== */

export const createPortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const data = getPortfolioData(req.body);

    /* VALIDATE REQUIRED FIELDS */

    if (!data.username || !data.fullName) {
      fail(
        400,
        "Username and full name are required."
      );
    }

    /* ATOMIC DATABASE TRANSACTION */

    const portfolio =
      await mongoose.connection.transaction(
        async (session) => {
          /* SECURE ACCOUNT WRITE */

          await acquireAccountWriteFence(
            req.user,
            session
          );

          /* CHECK DUPLICATE USERNAME */

          const existing = await Portfolio.exists({
            username: data.username,
          }).session(session);

          if (existing) {
            fail(
              400,
              "This username is already being used."
            );
          }

          /* PROTECT IMAGE REFERENCES */

          await protectImages(
            data,
            req.user.id,
            null,
            session
          );

          /* CREATE PORTFOLIO */

          const [created] = await Portfolio.create(
            [
              {
                ...data,
                user: req.user.id,
              },
            ],
            {
              session,
            }
          );

          return created;
        }
      );

    return res.status(201).json({
      success: true,

      message: portfolio.published
        ? "Portfolio published successfully!"
        : "Portfolio draft saved successfully!",

      portfolio,
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to create portfolio."
    );
  }
};

/* =====================================================
   UPDATE PORTFOLIO
===================================================== */

export const updatePortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    validatePortfolioId(req.params.id);

    const data = getPortfolioData(req.body);

    /* VALIDATE REQUIRED FIELDS */

    if (!data.username || !data.fullName) {
      fail(
        400,
        "Username and full name are required."
      );
    }

    /* ATOMIC DATABASE TRANSACTION */

    const portfolio =
      await mongoose.connection.transaction(
        async (session) => {
          /* SECURE ACCOUNT WRITE */

          await acquireAccountWriteFence(
            req.user,
            session
          );

          /* VERIFY PORTFOLIO OWNERSHIP */

          const current = await Portfolio.findOne({
            _id: req.params.id,
            user: req.user.id,
          }).session(session);

          if (!current) {
            fail(404, "Portfolio not found.");
          }

          /* CHECK DUPLICATE USERNAME */

          const duplicate = await Portfolio.exists({
            username: data.username,

            _id: {
              $ne: current._id,
            },
          }).session(session);

          if (duplicate) {
            fail(
              400,
              "This username is already being used."
            );
          }

          /* VALIDATE AND PROTECT IMAGES */

          await protectImages(
            data,
            req.user.id,
            current,
            session
          );

          /* UPDATE PORTFOLIO */

          Object.assign(current, data);

          await current.save({
            session,
          });

          return current;
        }
      );

    return res.json({
      success: true,

      message: portfolio.published
        ? "Portfolio updated and published successfully!"
        : "Portfolio draft saved successfully!",

      portfolio,
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to update portfolio."
    );
  }
};

/* =====================================================
   GET MY PORTFOLIOS
===================================================== */

export const getMyPortfolios = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const portfolios = await Portfolio.find({
      user: req.user.id,
    }).sort({
      updatedAt: -1,
    });

    return res.json({
      success: true,
      portfolios,
    });

  } catch (error) {
    console.error(
      "Get My Portfolios Error:",
      error.code || error.name
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch portfolios.",
    });
  }
};

/* =====================================================
   GET SINGLE PORTFOLIO FOR EDITING
===================================================== */

export const getMyPortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    validatePortfolioId(req.params.id);

    const portfolio = await Portfolio.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found.",
      });
    }

    return res.json({
      success: true,
      portfolio,
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to fetch portfolio."
    );
  }
};

/* =====================================================
   DELETE PORTFOLIO
===================================================== */

export const deletePortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    validatePortfolioId(req.params.id);

    await mongoose.connection.transaction(
      async (session) => {
        /* SECURE ACCOUNT WRITE */

        await acquireAccountWriteFence(
          req.user,
          session
        );

        /* DELETE OWNED PORTFOLIO */

        const portfolio =
          await Portfolio.findOneAndDelete(
            {
              _id: req.params.id,
              user: req.user.id,
            },
            {
              session,
            }
          );

        if (!portfolio) {
          fail(404, "Portfolio not found.");
        }

        /* START IMAGE CLEANUP GRACE PERIOD */

        await protectImages(
          {},
          req.user.id,
          portfolio,
          session
        );
      }
    );

    return res.json({
      success: true,
      message: "Portfolio deleted successfully.",
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to delete portfolio."
    );
  }
};

/* =====================================================
   PUBLISH PORTFOLIO
===================================================== */

export const publishPortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    validatePortfolioId(req.params.id);

    const portfolio =
      await mongoose.connection.transaction(
        async (session) => {
          /* SECURE ACCOUNT WRITE */

          await acquireAccountWriteFence(
            req.user,
            session
          );

          /* VERIFY PORTFOLIO OWNERSHIP */

          const current = await Portfolio.findOne({
            _id: req.params.id,
            user: req.user.id,
          }).session(session);

          if (!current) {
            fail(404, "Portfolio not found.");
          }

          /* REVALIDATE IMAGE REFERENCES */

          await protectImages(
            current,
            req.user.id,
            current,
            session
          );

          /* PUBLISH PORTFOLIO */

          current.published = true;

          current.searchIndexable =
            req.body?.searchIndexable === true;

          await current.save({
            session,
          });

          return current;
        }
      );

    return res.json({
      success: true,
      message: "Portfolio published successfully!",
      portfolio,
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to publish portfolio."
    );
  }
};

/* =====================================================
   UNPUBLISH PORTFOLIO
===================================================== */

export const unpublishPortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    validatePortfolioId(req.params.id);

    const portfolio =
      await mongoose.connection.transaction(
        async (session) => {
          /* SECURE ACCOUNT WRITE */

          await acquireAccountWriteFence(
            req.user,
            session
          );

          /* UNPUBLISH OWNED PORTFOLIO */

          const updated =
            await Portfolio.findOneAndUpdate(
              {
                _id: req.params.id,
                user: req.user.id,
              },
              {
                $set: {
                  published: false,
                  searchIndexable: false,
                },
              },
              {
                session,
                new: true,
                runValidators: true,
              }
            );

          if (!updated) {
            fail(404, "Portfolio not found.");
          }

          return updated;
        }
      );

    return res.json({
      success: true,
      message: "Portfolio unpublished successfully.",
      portfolio,
    });

  } catch (error) {
    return handleWriteError(
      res,
      error,
      "Failed to unpublish portfolio."
    );
  }
};

/* =====================================================
   GET PUBLIC PORTFOLIO
===================================================== */

export const getPortfolio = async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");

    const username = req.params.username
      .trim()
      .toLowerCase();

    const portfolio = await Portfolio.findOne({
      username,
      published: true,
    });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Published portfolio not found.",
      });
    }

    return res.json({
      success: true,
      portfolio,
    });

  } catch (error) {
    console.error(
      "Get Public Portfolio Error:",
      error.code || error.name
    );

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
