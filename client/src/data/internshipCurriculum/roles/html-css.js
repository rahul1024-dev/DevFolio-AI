const htmlCss = {
  id: "html-css",
  name: "HTML & CSS",
  icon: "🎨",
  description:
    "Build accessible, responsive, semantic, and production-ready web pages using HTML5 and modern CSS.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Learn the foundations of HTML and CSS and build simple web pages.",

      topics: [
        {
          id: "html-introduction",
          title: "HTML Introduction",
          description:
            "Understand HTML, its purpose, document structure, and how browsers render web pages.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML (HyperText Markup Language) is the standard markup language used to structure content on the web. HTML describes what each piece of content represents, such as a heading, paragraph, link, image, list, or form.",
              },
              {
                title: "Why it is used",
                content:
                  "HTML provides the structural foundation of every web page. Browsers use HTML elements to understand and display page content.",
              },
              {
                title: "How it works",
                content:
                  "A browser downloads an HTML document, parses its elements, builds a DOM tree, and then uses that structure to render the page.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<!DOCTYPE html><html><head><title>Page</title></head><body><h1>Hello</h1></body></html>",
              },
              {
                title: "Syntax explanation",
                content:
                  "The DOCTYPE identifies the document as modern HTML. The html element contains the document, head contains metadata, and body contains visible page content.",
              },
              {
                title: "Examples",
                content:
                  "A basic page can contain a heading, paragraph, link, image, list, and button inside the body element.",
              },
              {
                title: "When / where to use",
                content:
                  "Use HTML whenever you create a web page or web application interface. It is the structural layer of frontend development.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include missing the DOCTYPE, incorrectly nesting elements, using invalid markup, and using HTML elements only for visual styling.",
              },
              {
                title: "Real-world usage",
                content:
                  "Professional websites, dashboards, e-commerce applications, portfolios, SaaS products, and web applications all use HTML as their structural foundation.",
              },
            ],
          },

          practicals: [
            {
              id: "html-introduction-p1",
              title: "Create Your First HTML Page",
              instructions:
                "Create a valid HTML document containing a title, heading, paragraph, and link.",
              starterCode: "<!DOCTYPE html>\n<!-- Write your HTML here -->",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>This is my first web page.</p>\n  <a href=\"https://example.com\">Visit Example</a>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<!DOCTYPE html>" },
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" },
                { type: "contains", value: "<a" },
              ],
            },
            {
              id: "html-introduction-p2",
              title: "Create a Student Profile",
              instructions:
                "Build a simple student profile using a heading, paragraph, and contact link.",
              starterCode: "<!-- Create a student profile -->",
              solution:
                "<h1>Rahul Reddy</h1>\n<p>Electronics and Communication Engineering student.</p>\n<a href=\"mailto:student@example.com\">Contact Me</a>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" },
                { type: "contains", value: "mailto:" },
              ],
            },
            {
              id: "html-introduction-p3",
              title: "Create a Product Heading",
              instructions:
                "Create a product section with a product name, description, and price.",
              starterCode: "<section>\n  <!-- Add product content -->\n</section>",
              solution:
                "<section>\n  <h2>Wireless Headphones</h2>\n  <p>Noise cancelling wireless headphones.</p>\n  <strong>₹2,999</strong>\n</section>",
              checks: [
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<strong>" },
              ],
            },
            {
              id: "html-introduction-p4",
              title: "Create a Course Introduction",
              instructions:
                "Build a small course introduction section with a heading and description.",
              starterCode: "<!-- Build a course introduction -->",
              solution:
                "<h2>Full Stack Development</h2>\n<p>Learn frontend, backend, databases, APIs, authentication, and deployment.</p>",
              checks: [
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
              ],
            },
            {
              id: "html-introduction-p5",
              title: "Create a Navigation Link",
              instructions:
                "Create links for Home, Courses, and Contact.",
              starterCode: "<nav>\n  <!-- Add navigation links -->\n</nav>",
              solution:
                "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/courses\">Courses</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",
              checks: [
                { type: "contains", value: "<nav>" },
                { type: "contains", value: 'href="/"' },
                { type: "contains", value: 'href="/courses"' },
              ],
            },
            {
              id: "html-introduction-p6",
              title: "Build a Mini About Section",
              instructions:
                "Create an About section containing a heading, paragraph, and external profile link.",
              starterCode: "<section>\n  <!-- Build About section -->\n</section>",
              solution:
                "<section>\n  <h2>About Me</h2>\n  <p>I enjoy building practical software projects.</p>\n  <a href=\"https://github.com/\">GitHub</a>\n</section>",
              checks: [
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<a" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does HTML stand for?",
              answer: "HyperText Markup Language.",
            },
            {
              question: "What is HTML mainly responsible for?",
              answer: "The structure and meaning of web content.",
            },
            {
              question: "What does the browser build from HTML?",
              answer: "A Document Object Model (DOM) tree.",
            },
            {
              question: "Which element contains visible page content?",
              answer: "The body element.",
            },
            {
              question: "Why is DOCTYPE used?",
              answer: "It tells the browser to use standards mode.",
            },
            {
              question: "Is HTML a programming language?",
              answer: "No. HTML is a markup language.",
            },
          ],
        },

        {
          id: "html-document-structure",
          title: "HTML Document Structure",
          description:
            "Learn the standard structure of an HTML5 document and the purpose of its major elements.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "A valid HTML document follows a predictable structure consisting of DOCTYPE, html, head, and body elements.",
              },
              {
                title: "Why it is used",
                content:
                  "A consistent document structure improves browser compatibility, maintainability, accessibility, SEO, and team collaboration.",
              },
              {
                title: "How it works",
                content:
                  "The browser parses the document from the root html element and processes metadata in head before rendering the content inside body.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<!DOCTYPE html>\n<html lang=\"en\">\n<head>...</head>\n<body>...</body>\n</html>",
              },
              {
                title: "Syntax explanation",
                content:
                  "The lang attribute identifies the document language. Head stores metadata and linked resources while body contains the application interface.",
              },
              {
                title: "Examples",
                content:
                  "A production page normally contains a charset declaration, viewport metadata, title, stylesheet link, semantic body structure, and application content.",
              },
              {
                title: "When / where to use",
                content:
                  "Use this structure for every standalone HTML page, including pages generated by frontend frameworks.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include missing lang, missing viewport metadata, putting visible content inside head, and incorrectly nesting document-level elements.",
              },
              {
                title: "Real-world usage",
                content:
                  "Professional websites use standardized HTML document structure to support browsers, search engines, assistive technologies, and development tooling.",
              },
            ],
          },

          practicals: [
            {
              id: "html-document-structure-p1",
              title: "Create a Valid HTML5 Skeleton",
              instructions:
                "Create a complete HTML5 document with language, charset, viewport, title, and body.",
              starterCode: "<!-- Create the document -->",
              solution:
                "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My Website</title>\n</head>\n<body>\n  <h1>My Website</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<!DOCTYPE html>" },
                { type: "contains", value: 'lang="en"' },
                { type: "contains", value: 'charset="UTF-8"' },
                { type: "contains", value: "<body>" },
              ],
            },
            {
              id: "html-document-structure-p2",
              title: "Add Responsive Viewport Metadata",
              instructions:
                "Add the viewport metadata required for responsive mobile layouts.",
              starterCode:
                "<head>\n  <title>Responsive Page</title>\n</head>",
              solution:
                "<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Responsive Page</title>\n</head>",
              checks: [
                { type: "contains", value: 'name="viewport"' },
                { type: "contains", value: "width=device-width" },
              ],
            },
            {
              id: "html-document-structure-p3",
              title: "Add Character Encoding",
              instructions:
                "Add UTF-8 character encoding to the document head.",
              starterCode: "<head>\n  <!-- Add charset -->\n</head>",
              solution:
                "<head>\n  <meta charset=\"UTF-8\">\n</head>",
              checks: [
                { type: "contains", value: 'charset="UTF-8"' },
              ],
            },
            {
              id: "html-document-structure-p4",
              title: "Connect a Stylesheet",
              instructions:
                "Connect an external styles.css file from the document head.",
              starterCode: "<head>\n  <title>Styled Page</title>\n</head>",
              solution:
                "<head>\n  <title>Styled Page</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>",
              checks: [
                { type: "contains", value: 'rel="stylesheet"' },
                { type: "contains", value: 'href="styles.css"' },
              ],
            },
            {
              id: "html-document-structure-p5",
              title: "Create a Semantic Page Shell",
              instructions:
                "Create header, main, and footer areas inside body.",
              starterCode: "<body>\n  <!-- Add page structure -->\n</body>",
              solution:
                "<body>\n  <header>Site Header</header>\n  <main>\n    <h1>Welcome</h1>\n  </main>\n  <footer>Copyright 2026</footer>\n</body>",
              checks: [
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<footer>" },
              ],
            },
            {
              id: "html-document-structure-p6",
              title: "Build a Complete Landing Page Shell",
              instructions:
                "Combine document metadata, stylesheet loading, navigation, main content, and footer.",
              starterCode: "<!-- Build a complete page -->",
              solution:
                "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>DevFolio</title>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>\n<body>\n  <header><nav><a href=\"/\">DevFolio</a></nav></header>\n  <main><h1>Build Your Career</h1></main>\n  <footer>DevFolio</footer>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<!DOCTYPE html>" },
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<footer>" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is the root HTML element?",
              answer: "The html element.",
            },
            {
              question: "Where does page metadata normally go?",
              answer: "Inside the head element.",
            },
            {
              question: "Where does visible page content go?",
              answer: "Inside the body element.",
            },
            {
              question: "Why is lang important?",
              answer: "It identifies the document's language.",
            },
            {
              question: "Why is viewport metadata important?",
              answer: "It supports correct responsive rendering on mobile devices.",
            },
            {
              question: "How are external CSS files loaded?",
              answer: "Using a link element with rel=\"stylesheet\".",
            },
          ],
        },

        {
          id: "html-elements-tags",
          title: "HTML Elements & Tags",
          description:
            "Understand elements, opening and closing tags, nesting, void elements, and semantic meaning.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML elements represent pieces of document structure. Most elements use an opening tag and closing tag surrounding content, while some elements are void elements and do not have closing tags.",
              },
              {
                title: "Why it is used",
                content:
                  "Choosing the correct HTML element communicates meaning to browsers, search engines, developers, and assistive technologies.",
              },
              {
                title: "How it works",
                content:
                  "The browser parses tags into nodes in the DOM. Parent-child relationships are created from correctly nested elements.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<p>Paragraph content</p>\n<img src=\"photo.jpg\" alt=\"Profile photo\">",
              },
              {
                title: "Syntax explanation",
                content:
                  "The p element has opening and closing tags. The img element is a void element and uses attributes to describe its source and alternative text.",
              },
              {
                title: "Examples",
                content:
                  "Common elements include headings, paragraphs, links, lists, images, sections, articles, buttons, forms, inputs, tables, and navigation.",
              },
              {
                title: "When / where to use",
                content:
                  "Use semantic and structurally appropriate elements whenever creating HTML content instead of selecting elements only because of their default visual appearance.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include invalid nesting, forgetting closing tags where required, using div for everything, and confusing elements with CSS classes.",
              },
              {
                title: "Real-world usage",
                content:
                  "Professional frontend teams use meaningful HTML elements as the foundation for accessibility, SEO, maintainability, and component development.",
              },
            ],
          },

          practicals: [
            {
              id: "html-elements-p1",
              title: "Create Heading Hierarchy",
              instructions:
                "Create a page title followed by two section headings and paragraphs.",
              starterCode: "<!-- Add heading hierarchy -->",
              solution:
                "<h1>Web Development</h1>\n<h2>Frontend</h2>\n<p>Build user interfaces.</p>\n<h2>Backend</h2>\n<p>Build server-side applications.</p>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
              ],
            },
            {
              id: "html-elements-p2",
              title: "Build a Content Article",
              instructions:
                "Create an article with a heading, paragraphs, and a footer.",
              starterCode: "<article>\n  <!-- Add content -->\n</article>",
              solution:
                "<article>\n  <h2>Learning HTML</h2>\n  <p>HTML provides structure for web pages.</p>\n  <p>Semantic elements improve accessibility.</p>\n  <footer>Published 2026</footer>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<footer>" },
              ],
            },
            {
              id: "html-elements-p3",
              title: "Create a Button",
              instructions:
                "Create a button for submitting a form.",
              starterCode: "<!-- Add button -->",
              solution:
                "<button type=\"submit\">Submit Application</button>",
              checks: [
                { type: "contains", value: "<button" },
                { type: "contains", value: 'type="submit"' },
              ],
            },
            {
              id: "html-elements-p4",
              title: "Create an Image Element",
              instructions:
                "Add an image with a source, alternative text, and width.",
              starterCode: "<!-- Add image -->",
              solution:
                "<img src=\"profile.jpg\" alt=\"Student profile photo\" width=\"300\">",
              checks: [
                { type: "contains", value: "<img" },
                { type: "contains", value: 'alt="' },
                { type: "contains", value: 'src="' },
              ],
            },
            {
              id: "html-elements-p5",
              title: "Build a Semantic Section",
              instructions:
                "Create a section containing a heading, paragraph, and link.",
              starterCode: "<!-- Add semantic section -->",
              solution:
                "<section>\n  <h2>Our Courses</h2>\n  <p>Learn practical development skills.</p>\n  <a href=\"/courses\">Explore Courses</a>\n</section>",
              checks: [
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<a" },
              ],
            },
            {
              id: "html-elements-p6",
              title: "Combine Nested Elements",
              instructions:
                "Create a card using article, heading, paragraph, and button elements.",
              starterCode: "<!-- Build a card -->",
              solution:
                "<article>\n  <h2>Full Stack Internship</h2>\n  <p>Practice frontend and backend development.</p>\n  <button type=\"button\">Apply Now</button>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<button" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is an HTML element?",
              answer: "A structural unit represented by HTML markup.",
            },
            {
              question: "What is a void element?",
              answer: "An element that does not require a closing tag.",
            },
            {
              question: "Give one void element.",
              answer: "img, input, br, or meta.",
            },
            {
              question: "Why is semantic HTML important?",
              answer: "It communicates meaning and improves accessibility and SEO.",
            },
            {
              question: "What is nesting?",
              answer: "Placing one HTML element inside another.",
            },
            {
              question: "Should div be used for everything?",
              answer: "No. Prefer meaningful semantic elements when available.",
            },
          ],
        },

        {
          id: "html-attributes",
          title: "HTML Attributes",
          description:
            "Learn how attributes configure HTML elements and provide additional information.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML attributes provide additional information or configuration for an element. They are written inside the opening tag and usually use a name and value.",
              },
              {
                title: "Why it is used",
                content:
                  "Attributes control behavior, identify elements, connect resources, improve accessibility, and provide metadata needed by browsers and assistive technologies.",
              },
              {
                title: "How it works",
                content:
                  "The browser reads attributes while parsing an element and exposes them through the DOM. Different elements support different attributes.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<a href=\"/courses\" target=\"_blank\">Courses</a>\n<img src=\"photo.jpg\" alt=\"Profile\">",
              },
              {
                title: "Syntax explanation",
                content:
                  "Attribute names such as href, src, alt, id, class, and target modify an element's behavior or provide information.",
              },
              {
                title: "Examples",
                content:
                  "Links use href, images use src and alt, forms use action and method, and many elements can use class and id.",
              },
              {
                title: "When / where to use",
                content:
                  "Use attributes whenever an element needs configuration, identification, relationship information, or accessibility metadata.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include missing quotes, incorrect attribute names, duplicate IDs, missing alt text, and exposing sensitive information in attributes.",
              },
              {
                title: "Real-world usage",
                content:
                  "Attributes are used throughout production websites for navigation, styling hooks, accessibility, forms, analytics, responsive images, and browser behavior.",
              },
            ],
          },

          practicals: [
            {
              id: "html-attributes-p1",
              title: "Create a Link with Attributes",
              instructions:
                "Create a link pointing to an About page and open it in the same tab.",
              starterCode: "<!-- Create link -->",
              solution:
                "<a href=\"/about\" target=\"_self\">About Us</a>",
              checks: [
                { type: "contains", value: 'href="/about"' },
                { type: "contains", value: 'target="_self"' },
              ],
            },
            {
              id: "html-attributes-p2",
              title: "Create an Accessible Image",
              instructions:
                "Create an image with meaningful alternative text.",
              starterCode: "<!-- Create image -->",
              solution:
                "<img src=\"team.jpg\" alt=\"Development team working together\">",
              checks: [
                { type: "contains", value: 'src="team.jpg"' },
                { type: "contains", value: 'alt="' },
              ],
            },
            {
              id: "html-attributes-p3",
              title: "Create a Styled Hook",
              instructions:
                "Create a section with a reusable CSS class and unique ID.",
              starterCode: "<!-- Create section -->",
              solution:
                "<section id=\"about\" class=\"content-section\">\n  <h2>About</h2>\n</section>",
              checks: [
                { type: "contains", value: 'id="about"' },
                { type: "contains", value: 'class="content-section"' },
              ],
            },
            {
              id: "html-attributes-p4",
              title: "Create a Form Action",
              instructions:
                "Create a form that submits using POST to /register.",
              starterCode: "<!-- Create form -->",
              solution:
                "<form action=\"/register\" method=\"post\">\n  <button type=\"submit\">Register</button>\n</form>",
              checks: [
                { type: "contains", value: 'action="/register"' },
                { type: "contains", value: 'method="post"' },
              ],
            },
            {
              id: "html-attributes-p5",
              title: "Create a Download Link",
              instructions:
                "Create a link that downloads resume.pdf.",
              starterCode: "<!-- Create download link -->",
              solution:
                "<a href=\"resume.pdf\" download>Download Resume</a>",
              checks: [
                { type: "contains", value: 'href="resume.pdf"' },
                { type: "contains", value: "download" },
              ],
            },
            {
              id: "html-attributes-p6",
              title: "Combine Multiple Attributes",
              instructions:
                "Create an input with type, name, id, placeholder, and required attributes.",
              starterCode: "<!-- Create input -->",
              solution:
                "<input type=\"email\" name=\"email\" id=\"email\" placeholder=\"Enter email\" required>",
              checks: [
                { type: "contains", value: 'type="email"' },
                { type: "contains", value: 'name="email"' },
                { type: "contains", value: "required" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "Where are HTML attributes written?",
              answer: "Inside the opening tag.",
            },
            {
              question: "What attribute identifies an element uniquely?",
              answer: "id.",
            },
            {
              question: "What attribute provides reusable CSS classes?",
              answer: "class.",
            },
            {
              question: "Which attribute provides image alternative text?",
              answer: "alt.",
            },
            {
              question: "Which attribute specifies a link destination?",
              answer: "href.",
            },
            {
              question: "Why should IDs normally be unique?",
              answer: "An ID identifies one specific element in the document.",
            },
          ],
        },

        {
          id: "html-headings-paragraphs",
          title: "HTML Headings & Paragraphs",
          description:
            "Learn how to structure readable textual content using headings and paragraphs.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "Headings communicate the hierarchy of a document, while paragraphs represent blocks of related text.",
              },
              {
                title: "Why it is used",
                content:
                  "Correct heading hierarchy improves readability, accessibility, navigation, and search-engine understanding.",
              },
              {
                title: "How it works",
                content:
                  "Browsers expose headings and paragraphs as semantic DOM elements. Assistive technologies can use heading structure for navigation.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<h1>Main title</h1>\n<h2>Section title</h2>\n<p>Section content.</p>",
              },
              {
                title: "Syntax explanation",
                content:
                  "h1 represents the primary page heading, while h2 through h6 represent progressively nested sections.",
              },
              {
                title: "Examples",
                content:
                  "A blog can use h1 for the article title, h2 for major sections, h3 for subsections, and p for article text.",
              },
              {
                title: "When / where to use",
                content:
                  "Use headings to represent actual content hierarchy rather than selecting them because their default font size looks appropriate.",
              },
              {
                title: "Common mistakes",
                content:
                  "Avoid skipping heading levels without a structural reason, using headings only for styling, or placing large blocks of unrelated content in one paragraph.",
              },
              {
                title: "Real-world usage",
                content:
                  "Heading hierarchy is important for blogs, documentation, dashboards, portfolios, e-commerce pages, and accessible application interfaces.",
              },
            ],
          },

          practicals: [
            {
              id: "html-headings-p1",
              title: "Create a Portfolio Hierarchy",
              instructions:
                "Create a portfolio title, About section, Skills subsection, and Projects section.",
              starterCode: "<!-- Create heading hierarchy -->",
              solution:
                "<h1>Rahul's Portfolio</h1>\n<h2>About Me</h2>\n<p>I build software projects.</p>\n<h2>Skills</h2>\n<h3>Frontend</h3>\n<p>HTML, CSS, JavaScript.</p>\n<h2>Projects</h2>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<h3>" },
              ],
            },
            {
              id: "html-headings-p2",
              title: "Build an Article Introduction",
              instructions:
                "Create an article title and two introductory paragraphs.",
              starterCode: "<article>\n  <!-- Add article -->\n</article>",
              solution:
                "<article>\n  <h1>Learning Full Stack Development</h1>\n  <p>Full stack development combines frontend and backend engineering.</p>\n  <p>Practice is essential for building reliable applications.</p>\n</article>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" },
              ],
            },
            {
              id: "html-headings-p3",
              title: "Create Course Sections",
              instructions:
                "Create three course sections with headings and descriptions.",
              starterCode: "<!-- Add course sections -->",
              solution:
                "<h2>HTML & CSS</h2>\n<p>Learn web structure and styling.</p>\n<h2>JavaScript</h2>\n<p>Learn browser programming.</p>\n<h2>Backend</h2>\n<p>Learn server-side development.</p>",
              checks: [
                { type: "contains", value: "HTML & CSS" },
                { type: "contains", value: "JavaScript" },
                { type: "contains", value: "Backend" },
              ],
            },
            {
              id: "html-headings-p4",
              title: "Build FAQ Structure",
              instructions:
                "Create an FAQ title with three question headings and answers.",
              starterCode: "<!-- Build FAQ -->",
              solution:
                "<h1>Frequently Asked Questions</h1>\n<h2>What is HTML?</h2>\n<p>HTML structures web content.</p>\n<h2>What is CSS?</h2>\n<p>CSS controls presentation.</p>\n<h2>What is JavaScript?</h2>\n<p>JavaScript adds behavior.</p>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
              ],
            },
            {
              id: "html-headings-p5",
              title: "Create Documentation Structure",
              instructions:
                "Create documentation with a main heading, sections, and subsections.",
              starterCode: "<!-- Create documentation -->",
              solution:
                "<h1>API Documentation</h1>\n<h2>Authentication</h2>\n<h3>Access Token</h3>\n<p>Send the token in the Authorization header.</p>\n<h2>Endpoints</h2>\n<h3>Users</h3>\n<p>Retrieve user information.</p>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<h3>" },
              ],
            },
            {
              id: "html-headings-p6",
              title: "Build a Product Description",
              instructions:
                "Create a product heading, overview, features heading, and description.",
              starterCode: "<!-- Build product content -->",
              solution:
                "<h1>DevFolio Pro</h1>\n<p>An AI-powered career preparation platform.</p>\n<h2>Features</h2>\n<p>Resume building, portfolio creation, and interview preparation.</p>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "How many standard HTML heading levels exist?",
              answer: "Six, from h1 through h6.",
            },
            {
              question: "What should h1 normally represent?",
              answer: "The primary heading of the page or main content.",
            },
            {
              question: "What does p represent?",
              answer: "A paragraph of text.",
            },
            {
              question: "Should headings be chosen only for font size?",
              answer: "No. Choose them based on document hierarchy.",
            },
            {
              question: "Why is heading hierarchy important?",
              answer: "It improves structure, accessibility, navigation, and SEO.",
            },
            {
              question: "Can CSS change heading appearance?",
              answer: "Yes, CSS controls visual presentation independently of semantics.",
            },
          ],
        },
      ],
    },

    {
      id: "core",
      name: "Core",
      description:
        "Develop practical HTML and CSS skills used in everyday frontend development.",

      topics: [
        {
          id: "html-text-formatting",
          title: "HTML Text Formatting",
          description:
            "Use semantic text elements to communicate emphasis, importance, code, and other textual meaning.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML provides semantic elements for representing emphasis, importance, quotations, code, deleted text, highlighted text, and other textual meaning.",
              },
              {
                title: "Why it is used",
                content:
                  "Semantic text markup communicates meaning rather than simply changing visual appearance.",
              },
              {
                title: "How it works",
                content:
                  "Browsers render semantic elements with default styles while assistive technologies can interpret their meaning.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<strong>Important</strong>\n<em>Emphasized</em>\n<code>npm install</code>",
              },
              {
                title: "Syntax explanation",
                content:
                  "strong communicates importance, em communicates emphasis, and code represents a fragment of computer code.",
              },
              {
                title: "Examples",
                content:
                  "Documentation commonly uses code for commands, strong for warnings, em for emphasis, and blockquote for quoted material.",
              },
              {
                title: "When / where to use",
                content:
                  "Use semantic text elements whenever the meaning of text matters to users, search engines, or assistive technology.",
              },
              {
                title: "Common mistakes",
                content:
                  "Do not use strong or em only because they look bold or italic. Do not replace semantic meaning with CSS styling alone.",
              },
              {
                title: "Real-world usage",
                content:
                  "Documentation, tutorials, blogs, legal pages, product descriptions, and technical interfaces use semantic text markup extensively.",
              },
            ],
          },

          practicals: [
            {
              id: "html-text-p1",
              title: "Mark Important Information",
              instructions:
                "Mark a warning message as important.",
              starterCode: "<p>Never share your password.</p>",
              solution:
                "<p><strong>Never share your password.</strong></p>",
              checks: [
                { type: "contains", value: "<strong>" },
              ],
            },
            {
              id: "html-text-p2",
              title: "Emphasize a Phrase",
              instructions:
                "Semantically emphasize the phrase 'learn by building'.",
              starterCode: "<p>Successful developers learn by building.</p>",
              solution:
                "<p>Successful developers <em>learn by building</em>.</p>",
              checks: [
                { type: "contains", value: "<em>" },
              ],
            },
            {
              id: "html-text-p3",
              title: "Display Code",
              instructions:
                "Display the command npm run dev as inline code.",
              starterCode: "<p>Start the application with:</p>",
              solution:
                "<p>Start the application with <code>npm run dev</code>.</p>",
              checks: [
                { type: "contains", value: "<code>" },
              ],
            },
            {
              id: "html-text-p4",
              title: "Create a Quote",
              instructions:
                "Create a block quotation containing a development principle.",
              starterCode: "<!-- Add quotation -->",
              solution:
                "<blockquote>\n  Build small, test often, and improve continuously.\n</blockquote>",
              checks: [
                { type: "contains", value: "<blockquote>" },
              ],
            },
            {
              id: "html-text-p5",
              title: "Create Highlighted Text",
              instructions:
                "Highlight the word 'Important' using semantic HTML.",
              starterCode: "<p>Important information</p>",
              solution:
                "<p><mark>Important</mark> information</p>",
              checks: [
                { type: "contains", value: "<mark>" },
              ],
            },
            {
              id: "html-text-p6",
              title: "Build a Documentation Note",
              instructions:
                "Create a note containing importance, code, and emphasis.",
              starterCode: "<aside>\n  <!-- Build note -->\n</aside>",
              solution:
                "<aside>\n  <strong>Important:</strong> Run <code>npm install</code> before starting the project. <em>Keep dependencies updated.</em>\n</aside>",
              checks: [
                { type: "contains", value: "<strong>" },
                { type: "contains", value: "<code>" },
                { type: "contains", value: "<em>" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does strong communicate?",
              answer: "Strong importance.",
            },
            {
              question: "What does em communicate?",
              answer: "Emphasis.",
            },
            {
              question: "Which element represents code?",
              answer: "code.",
            },
            {
              question: "Which element represents a block quotation?",
              answer: "blockquote.",
            },
            {
              question: "Why use semantic formatting?",
              answer: "It communicates meaning beyond visual appearance.",
            },
            {
              question: "Can CSS still style semantic elements?",
              answer: "Yes.",
            },
          ],
        },

        {
          id: "html-links-navigation",
          title: "HTML Links & Navigation",
          description:
            "Create internal navigation, external links, email links, downloads, and accessible navigation structures.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "The anchor element creates hyperlinks between pages, sections, resources, and external destinations.",
              },
              {
                title: "Why it is used",
                content:
                  "Links form the navigation system of the web and allow users to move between resources and application routes.",
              },
              {
                title: "How it works",
                content:
                  "The href attribute identifies the destination. Browsers navigate to the referenced URL when a user activates the link.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<a href=\"/about\">About</a>\n<a href=\"https://example.com\">External Site</a>",
              },
              {
                title: "Syntax explanation",
                content:
                  "href contains the destination. Relative URLs point within the current site while absolute URLs can point to external websites.",
              },
              {
                title: "Examples",
                content:
                  "Navigation menus, footer links, product links, documentation references, email links, phone links, and downloadable resources use anchors.",
              },
              {
                title: "When / where to use",
                content:
                  "Use anchors when the user should navigate to another resource or location. Use buttons for actions rather than navigation.",
              },
              {
                title: "Common mistakes",
                content:
                  "Avoid empty href values, misleading link text, using buttons for navigation, and opening new tabs without a meaningful reason.",
              },
              {
                title: "Real-world usage",
                content:
                  "Every major website uses links for navigation, search results, product pages, account pages, documentation, and external resources.",
              },
            ],
          },

          practicals: [
            {
              id: "html-links-p1",
              title: "Create Main Navigation",
              instructions:
                "Create Home, About, Projects, and Contact navigation links.",
              starterCode: "<nav>\n  <!-- Add links -->\n</nav>",
              solution:
                "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n  <a href=\"/projects\">Projects</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",
              checks: [
                { type: "contains", value: 'href="/"' },
                { type: "contains", value: 'href="/about"' },
                { type: "contains", value: 'href="/projects"' },
                { type: "contains", value: 'href="/contact"' },
              ],
            },
            {
              id: "html-links-p2",
              title: "Create an External Link",
              instructions:
                "Create a link to the official MDN website.",
              starterCode: "<!-- Add external link -->",
              solution:
                "<a href=\"https://developer.mozilla.org/\">Learn HTML on MDN</a>",
              checks: [
                { type: "contains", value: "https://developer.mozilla.org/" },
              ],
            },
            {
              id: "html-links-p3",
              title: "Create an Email Link",
              instructions:
                "Create a link that opens an email application.",
              starterCode: "<!-- Add email link -->",
              solution:
                "<a href=\"mailto:hello@example.com\">Email Us</a>",
              checks: [
                { type: "contains", value: "mailto:" },
              ],
            },
            {
              id: "html-links-p4",
              title: "Create a Download Link",
              instructions:
                "Create a link for downloading a PDF resume.",
              starterCode: "<!-- Add resume download -->",
              solution:
                "<a href=\"resume.pdf\" download>Download Resume</a>",
              checks: [
                { type: "contains", value: "download" },
                { type: "contains", value: "resume.pdf" },
              ],
            },
            {
              id: "html-links-p5",
              title: "Create Section Navigation",
              instructions:
                "Create links that navigate to About and Contact sections on the same page.",
              starterCode: "<nav>\n  <!-- Add anchors -->\n</nav>",
              solution:
                "<nav>\n  <a href=\"#about\">About</a>\n  <a href=\"#contact\">Contact</a>\n</nav>\n<section id=\"about\"><h2>About</h2></section>\n<section id=\"contact\"><h2>Contact</h2></section>",
              checks: [
                { type: "contains", value: 'href="#about"' },
                { type: "contains", value: 'id="about"' },
                { type: "contains", value: 'href="#contact"' },
              ],
            },
            {
              id: "html-links-p6",
              title: "Build Accessible Navigation",
              instructions:
                "Create a semantic navigation area with meaningful link text.",
              starterCode: "<!-- Build navigation -->",
              solution:
                "<nav aria-label=\"Primary navigation\">\n  <a href=\"/\">Home</a>\n  <a href=\"/courses\">Courses</a>\n  <a href=\"/internships\">Internships</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",
              checks: [
                { type: "contains", value: "<nav" },
                { type: "contains", value: 'aria-label="Primary navigation"' },
                { type: "contains", value: 'href="/courses"' },
              ],
            },
          ],

          quickChecks: [
            {
              question: "Which element creates a hyperlink?",
              answer: "The anchor element, a.",
            },
            {
              question: "Which attribute specifies its destination?",
              answer: "href.",
            },
            {
              question: "What does #about represent?",
              answer: "A fragment link to an element with id=\"about\".",
            },
            {
              question: "Which protocol creates an email link?",
              answer: "mailto:.",
            },
            {
              question: "Should buttons normally replace navigation links?",
              answer: "No. Use links for navigation and buttons for actions.",
            },
            {
              question: "What element provides semantic navigation?",
              answer: "nav.",
            },
          ],
        },
      ],
    },

    {
      id: "intermediate",
      name: "Intermediate",
      description:
        "Build responsive and accessible interfaces using forms, semantic HTML, and modern CSS.",

      topics: [
        {
          id: "html-semantic-html",
          title: "Semantic HTML",
          description:
            "Use meaningful HTML elements to create accessible and maintainable page structures.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "Semantic HTML uses elements whose names communicate their purpose, such as header, nav, main, section, article, aside, and footer.",
              },
              {
                title: "Why it is used",
                content:
                  "Semantic markup improves accessibility, SEO, maintainability, and the ability of developers to understand page structure.",
              },
              {
                title: "How it works",
                content:
                  "Browsers expose semantic elements through the DOM and accessibility tree, allowing assistive technologies to understand page landmarks.",
              },
              {
                title: "Syntax / structure",
                content:
                  "<header>...</header>\n<main>...</main>\n<article>...</article>\n<footer>...</footer>",
              },
              {
                title: "Syntax explanation",
                content:
                  "Each semantic element communicates a structural role. main identifies primary content, article identifies independent content, and nav identifies navigation.",
              },
              {
                title: "Examples",
                content:
                  "A blog can use header for branding, nav for navigation, main for content, article for posts, aside for related content, and footer for supporting information.",
              },
              {
                title: "When / where to use",
                content:
                  "Use semantic elements whenever their meaning matches the content structure. Use div when no more meaningful semantic element is appropriate.",
              },
              {
                title: "Common mistakes",
                content:
                  "Avoid replacing every semantic element with div, creating multiple confusing main regions, or using semantic elements solely for their default styling.",
              },
              {
                title: "Real-world usage",
                content:
                  "Production websites use semantic landmarks to improve navigation for keyboard and screen-reader users while keeping code maintainable.",
              },
            ],
          },

          practicals: [
            {
              id: "semantic-html-p1",
              title: "Build a Semantic Header",
              instructions:
                "Create a header containing branding and navigation.",
              starterCode: "<!-- Create semantic header -->",
              solution:
                "<header>\n  <a href=\"/\">DevFolio</a>\n  <nav aria-label=\"Primary navigation\">\n    <a href=\"/courses\">Courses</a>\n    <a href=\"/internships\">Internships</a>\n  </nav>\n</header>",
              checks: [
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<nav" },
              ],
            },
            {
              id: "semantic-html-p2",
              title: "Create Main Content",
              instructions:
                "Create a main region containing a page heading and article.",
              starterCode: "<!-- Create main content -->",
              solution:
                "<main>\n  <h1>Career Preparation</h1>\n  <article>\n    <h2>Internship Preparation</h2>\n    <p>Practice role-specific skills.</p>\n  </article>\n</main>",
              checks: [
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<article>" },
              ],
            },
            {
              id: "semantic-html-p3",
              title: "Build a Blog Article",
              instructions:
                "Create a semantic article with header, content, and footer.",
              starterCode: "<article>\n  <!-- Build article -->\n</article>",
              solution:
                "<article>\n  <header><h2>Learning CSS Grid</h2></header>\n  <p>CSS Grid makes two-dimensional layouts easier to manage.</p>\n  <footer>Published by DevFolio</footer>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<footer>" },
              ],
            },
            {
              id: "semantic-html-p4",
              title: "Create an Aside",
              instructions:
                "Create related content using an aside element.",
              starterCode: "<!-- Add related content -->",
              solution:
                "<aside>\n  <h2>Related Topics</h2>\n  <a href=\"/html\">HTML</a>\n  <a href=\"/css\">CSS</a>\n</aside>",
              checks: [
                { type: "contains", value: "<aside>" },
              ],
            },
            {
              id: "semantic-html-p5",
              title: "Create a Page Footer",
              instructions:
                "Build a footer with copyright and contact information.",
              starterCode: "<!-- Create footer -->",
              solution:
                "<footer>\n  <p>© 2026 DevFolio</p>\n  <a href=\"/contact\">Contact Support</a>\n</footer>",
              checks: [
                { type: "contains", value: "<footer>" },
                { type: "contains", value: "© 2026" },
              ],
            },
            {
              id: "semantic-html-p6",
              title: "Build a Complete Semantic Layout",
              instructions:
                "Combine header, nav, main, section, article, aside, and footer.",
              starterCode: "<!-- Build semantic layout -->",
              solution:
                "<header><nav><a href=\"/\">DevFolio</a></nav></header>\n<main>\n  <section>\n    <h1>Career Preparation</h1>\n    <article><h2>Internships</h2><p>Practice real skills.</p></article>\n  </section>\n  <aside><h2>Resources</h2></aside>\n</main>\n<footer><p>© 2026 DevFolio</p></footer>",
              checks: [
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<aside>" },
                { type: "contains", value: "<footer>" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is semantic HTML?",
              answer: "HTML that communicates the meaning and role of content.",
            },
            {
              question: "Which element represents primary page content?",
              answer: "main.",
            },
            {
              question: "Which element represents navigation?",
              answer: "nav.",
            },
            {
              question: "Which element represents independent content?",
              answer: "article.",
            },
            {
              question: "When should div be used?",
              answer: "When no more appropriate semantic element exists.",
            },
            {
              question: "Does semantic HTML improve accessibility?",
              answer: "Yes.",
            },
          ],
        },

        {
          id: "css-introduction",
          title: "CSS Introduction",
          description:
            "Understand CSS, selectors, declarations, the cascade, and how styles are applied to HTML.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "CSS (Cascading Style Sheets) controls the visual presentation and layout of HTML documents.",
              },
              {
                title: "Why it is used",
                content:
                  "CSS separates presentation from structure and allows developers to create consistent, responsive, and maintainable interfaces.",
              },
              {
                title: "How it works",
                content:
                  "The browser matches CSS selectors to DOM elements, calculates applicable declarations through the cascade, and applies computed styles during rendering.",
              },
              {
                title: "Syntax / structure",
                content:
                  "selector {\n  property: value;\n}",
              },
              {
                title: "Syntax explanation",
                content:
                  "A selector identifies elements. A declaration consists of a property and value. Multiple declarations can be grouped inside a rule.",
              },
              {
                title: "Examples",
                content:
                  "CSS can change colors, fonts, spacing, borders, dimensions, positioning, and responsive layouts.",
              },
              {
                title: "When / where to use",
                content:
                  "Use CSS whenever an interface needs controlled presentation, layout, responsive behavior, animation, or visual hierarchy.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include overly specific selectors, duplicated rules, excessive !important usage, and mixing unrelated styles into one rule.",
              },
              {
                title: "Real-world usage",
                content:
                  "Modern frontend applications use CSS directly or through methodologies, modules, preprocessors, utility frameworks, or CSS-in-JS systems.",
              },
            ],
          },

          practicals: [
            {
              id: "css-introduction-p1",
              title: "Style a Heading",
              instructions:
                "Make an h1 dark blue and center aligned.",
              starterCode: "h1 {\n  /* Add styles */\n}",
              solution:
                "h1 {\n  color: #1e3a8a;\n  text-align: center;\n}",
              checks: [
                { type: "contains", value: "color:" },
                { type: "contains", value: "text-align:" },
              ],
            },
            {
              id: "css-introduction-p2",
              title: "Style a Card",
              instructions:
                "Create a card with white background, padding, and rounded corners.",
              starterCode: ".card {\n  /* Add styles */\n}",
              solution:
                ".card {\n  background: white;\n  padding: 24px;\n  border-radius: 12px;\n}",
              checks: [
                { type: "contains", value: "background:" },
                { type: "contains", value: "padding:" },
                { type: "contains", value: "border-radius:" },
              ],
            },
            {
              id: "css-introduction-p3",
              title: "Create a Button Style",
              instructions:
                "Style a button with padding, background color, and white text.",
              starterCode: ".button {\n  /* Add styles */\n}",
              solution:
                ".button {\n  padding: 12px 20px;\n  background: #2563eb;\n  color: white;\n}",
              checks: [
                { type: "contains", value: "padding:" },
                { type: "contains", value: "background:" },
                { type: "contains", value: "color:" },
              ],
            },
            {
              id: "css-introduction-p4",
              title: "Style a Paragraph",
              instructions:
                "Set readable font size and line height for a paragraph.",
              starterCode: "p {\n  /* Add styles */\n}",
              solution:
                "p {\n  font-size: 16px;\n  line-height: 1.6;\n}",
              checks: [
                { type: "contains", value: "font-size:" },
                { type: "contains", value: "line-height:" },
              ],
            },
            {
              id: "css-introduction-p5",
              title: "Create a Page Background",
              instructions:
                "Give the page a light background and readable text color.",
              starterCode: "body {\n  /* Add styles */\n}",
              solution:
                "body {\n  background: #f8fafc;\n  color: #111827;\n}",
              checks: [
                { type: "contains", value: "background:" },
                { type: "contains", value: "color:" },
              ],
            },
            {
              id: "css-introduction-p6",
              title: "Build a Basic Profile Card",
              instructions:
                "Style a profile card with width, padding, border, and typography.",
              starterCode: ".profile-card {\n  /* Build the card */\n}",
              solution:
                ".profile-card {\n  max-width: 400px;\n  padding: 24px;\n  border: 1px solid #d1d5db;\n  border-radius: 12px;\n  font-family: Arial, sans-serif;\n}",
              checks: [
                { type: "contains", value: "max-width:" },
                { type: "contains", value: "padding:" },
                { type: "contains", value: "border:" },
                { type: "contains", value: "font-family:" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What does CSS stand for?",
              answer: "Cascading Style Sheets.",
            },
            {
              question: "What does a CSS selector identify?",
              answer: "The elements to which styles should apply.",
            },
            {
              question: "What is a declaration?",
              answer: "A CSS property paired with a value.",
            },
            {
              question: "What does the cascade determine?",
              answer: "Which applicable styles win when rules conflict.",
            },
            {
              question: "What does padding control?",
              answer: "Space inside an element's border.",
            },
            {
              question: "What does margin control?",
              answer: "Space outside an element's border.",
            },
          ],
        },
      ],
    },

    {
      id: "advanced",
      name: "Advanced",
      description:
        "Apply modern CSS layout, responsive design, accessibility, performance, and production practices.",

      topics: [
        {
          id: "css-flexbox",
          title: "CSS Flexbox",
          description:
            "Build one-dimensional layouts using flex containers, alignment, sizing, wrapping, and gaps.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "Flexbox is a CSS layout system designed for arranging elements along one primary axis while providing powerful alignment and sizing controls.",
              },
              {
                title: "Why it is used",
                content:
                  "Flexbox simplifies navigation bars, card rows, toolbars, forms, centered layouts, and many responsive component arrangements.",
              },
              {
                title: "How it works",
                content:
                  "A parent becomes a flex container with display:flex. Its direct children become flex items and can be distributed and aligned using flex properties.",
              },
              {
                title: "Syntax / structure",
                content:
                  ".container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}",
              },
              {
                title: "Syntax explanation",
                content:
                  "justify-content controls distribution on the main axis, align-items controls the cross axis, and gap controls spacing between items.",
              },
              {
                title: "Examples",
                content:
                  "Flexbox is ideal for navigation menus, horizontal cards, button groups, centered content, and responsive rows.",
              },
              {
                title: "When / where to use",
                content:
                  "Use Flexbox for one-dimensional layouts where elements primarily flow in a row or column.",
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include misunderstanding main and cross axes, using fixed widths unnecessarily, and forgetting flex-wrap when content needs to move onto another line.",
              },
              {
                title: "Real-world usage",
                content:
                  "Most modern interfaces use Flexbox for component-level layouts such as headers, cards, controls, navigation, and form groups.",
              },
            ],
          },

          practicals: [
            {
              id: "css-flexbox-p1",
              title: "Create a Navigation Bar",
              instructions:
                "Use Flexbox to place a logo on the left and links on the right.",
              starterCode: ".navbar {\n  /* Add flex styles */\n}",
              solution:
                ".navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}",
              checks: [
                { type: "contains", value: "display: flex" },
                { type: "contains", value: "justify-content:" },
                { type: "contains", value: "align-items:" },
              ],
            },
            {
              id: "css-flexbox-p2",
              title: "Center Content",
              instructions:
                "Center an item horizontally and vertically.",
              starterCode: ".container {\n  height: 300px;\n}",
              solution:
                ".container {\n  height: 300px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
              checks: [
                { type: "contains", value: "display: flex" },
                { type: "contains", value: "justify-content: center" },
                { type: "contains", value: "align-items: center" },
              ],
            },
            {
              id: "css-flexbox-p3",
              title: "Create a Card Row",
              instructions:
                "Arrange three cards horizontally with consistent spacing.",
              starterCode: ".cards {\n  /* Build layout */\n}",
              solution:
                ".cards {\n  display: flex;\n  gap: 24px;\n  flex-wrap: wrap;\n}",
              checks: [
                { type: "contains", value: "display: flex" },
                { type: "contains", value: "gap:" },
                { type: "contains", value: "flex-wrap:" },
              ],
            },
            {
              id: "css-flexbox-p4",
              title: "Create a Button Group",
              instructions:
                "Place buttons in a row with a consistent gap.",
              starterCode: ".actions {\n  /* Add layout */\n}",
              solution:
                ".actions {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}",
              checks: [
                { type: "contains", value: "display: flex" },
                { type: "contains", value: "gap:" },
              ],
            },
            {
              id: "css-flexbox-p5",
              title: "Build a Responsive Toolbar",
              instructions:
                "Create a toolbar that can wrap when there is insufficient space.",
              starterCode: ".toolbar {\n  /* Build toolbar */\n}",
              solution:
                ".toolbar {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}",
              checks: [
                { type: "contains", value: "flex-wrap: wrap" },
                { type: "contains", value: "align-items:" },
              ],
            },
            {
              id: "css-flexbox-p6",
              title: "Build a Dashboard Header",
              instructions:
                "Create a header with title and actions aligned responsively.",
              starterCode: ".dashboard-header {\n  /* Build layout */\n}",
              solution:
                ".dashboard-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}",
              checks: [
                { type: "contains", value: "display: flex" },
                { type: "contains", value: "justify-content: space-between" },
                { type: "contains", value: "flex-wrap: wrap" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "How do you create a flex container?",
              answer: "Use display: flex.",
            },
            {
              question: "What does justify-content control?",
              answer: "Distribution along the main axis.",
            },
            {
              question: "What does align-items control?",
              answer: "Alignment along the cross axis.",
            },
            {
              question: "What does gap control?",
              answer: "Spacing between flex items.",
            },
            {
              question: "What does flex-wrap do?",
              answer: "Allows items to move onto additional lines.",
            },
            {
              question: "Is Flexbox mainly one-dimensional?",
              answer: "Yes.",
            },
          ],
        },

        {
          id: "css-grid",
          title: "CSS Grid",
          description:
            "Build two-dimensional layouts using grid columns, rows, gaps, areas, and responsive techniques.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "CSS Grid is a two-dimensional layout system that controls rows and columns simultaneously.",
              },
              {
                title: "Why it is used",
                content:
                  "Grid makes complex page layouts, dashboards, galleries, and card systems easier to structure and maintain.",
              },
              {
                title: "How it works",
                content:
                  "A parent becomes a grid container. Child elements are placed into rows and columns defined by grid tracks or automatically generated by the browser.",
              },
              {
                title: "Syntax / structure",
                content:
                  ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}",
              },
              {
                title: "Syntax explanation",
                content:
                  "grid-template-columns defines column tracks, repeat creates repeated tracks, 1fr distributes available space, and gap creates spacing.",
              },
              {
                title: "Examples",
                content:
                  "Dashboards, product grids, image galleries, pricing tables, and page layouts can use CSS Grid.",
              },
              {
                title: "When / where to use",
                content:
                  "Use Grid when both rows and columns matter or when a component needs structured two-dimensional placement.",
              },
              {
                title: "Common mistakes",
                content:
                  "Avoid creating unnecessary fixed dimensions and overly complicated explicit positioning when simpler responsive tracks are sufficient.",
              },
              {
                title: "Real-world usage",
                content:
                  "Grid is common in dashboards, admin panels, responsive card collections, landing pages, and application shells.",
              },
            ],
          },

          practicals: [
            {
              id: "css-grid-p1",
              title: "Create a Three-Column Grid",
              instructions:
                "Create three equal columns with a 20px gap.",
              starterCode: ".cards {\n  /* Add grid */\n}",
              solution:
                ".cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}",
              checks: [
                { type: "contains", value: "display: grid" },
                { type: "contains", value: "grid-template-columns" },
                { type: "contains", value: "repeat(3, 1fr)" },
              ],
            },
            {
              id: "css-grid-p2",
              title: "Create a Responsive Grid",
              instructions:
                "Create cards that automatically fit available width.",
              starterCode: ".cards {\n  /* Create responsive grid */\n}",
              solution:
                ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 20px;\n}",
              checks: [
                { type: "contains", value: "auto-fit" },
                { type: "contains", value: "minmax" },
              ],
            },
            {
              id: "css-grid-p3",
              title: "Create Dashboard Columns",
              instructions:
                "Create a dashboard with a sidebar column and flexible content column.",
              starterCode: ".dashboard {\n  /* Add layout */\n}",
              solution:
                ".dashboard {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  gap: 24px;\n}",
              checks: [
                { type: "contains", value: "display: grid" },
                { type: "contains", value: "240px 1fr" },
              ],
            },
            {
              id: "css-grid-p4",
              title: "Create a Gallery",
              instructions:
                "Build a responsive image gallery grid.",
              starterCode: ".gallery {\n  /* Build gallery */\n}",
              solution:
                ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 16px;\n}",
              checks: [
                { type: "contains", value: "display: grid" },
                { type: "contains", value: "minmax(180px, 1fr)" },
              ],
            },
            {
              id: "css-grid-p5",
              title: "Create a Two-Column Form",
              instructions:
                "Create a form layout with two equal columns.",
              starterCode: ".form-grid {\n  /* Add columns */\n}",
              solution:
                ".form-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}",
              checks: [
                { type: "contains", value: "grid-template-columns: 1fr 1fr" },
                { type: "contains", value: "gap:" },
              ],
            },
            {
              id: "css-grid-p6",
              title: "Build a Dashboard Layout",
              instructions:
                "Create a responsive dashboard with sidebar and main content.",
              starterCode: ".dashboard {\n  /* Build dashboard */\n}",
              solution:
                ".dashboard {\n  display: grid;\n  grid-template-columns: 220px minmax(0, 1fr);\n  gap: 24px;\n}\n\n@media (max-width: 768px) {\n  .dashboard {\n    grid-template-columns: 1fr;\n  }\n}",
              checks: [
                { type: "contains", value: "display: grid" },
                { type: "contains", value: "minmax(0, 1fr)" },
                { type: "contains", value: "@media" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What is CSS Grid designed for?",
              answer: "Two-dimensional layouts using rows and columns.",
            },
            {
              question: "How do you create a grid container?",
              answer: "Use display: grid.",
            },
            {
              question: "What does 1fr mean?",
              answer: "One fraction of the available grid space.",
            },
            {
              question: "What does repeat() do?",
              answer: "Creates repeated grid tracks.",
            },
            {
              question: "What does minmax() help with?",
              answer: "Defining flexible minimum and maximum track sizes.",
            },
            {
              question: "Can Grid and Flexbox be used together?",
              answer: "Yes.",
            },
          ],
        },
      ],
    },

    {
      id: "industry-practical",
      name: "Industry / Practical",
      description:
        "Apply HTML and CSS knowledge to realistic frontend projects.",

      topics: [
        {
          id: "build-responsive-portfolio",
          title: "Build a Responsive Portfolio Page",
          description:
            "Combine semantic HTML, responsive CSS, Flexbox, Grid, forms, and accessibility into a portfolio page.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "A professional portfolio page presents a developer's profile, skills, projects, experience, and contact information in a structured and responsive interface.",
              },
              {
                title: "Why it is used",
                content:
                  "A portfolio demonstrates practical development ability and gives recruiters evidence of projects and technical skills.",
              },
              {
                title: "How it works",
                content:
                  "Semantic HTML provides structure while CSS controls responsive layout, spacing, typography, visual hierarchy, and interaction states.",
              },
              {
                title: "Syntax / structure",
                content:
                  "Use semantic sections such as header, main, section, article, and footer, combined with Flexbox/Grid CSS layouts.",
              },
              {
                title: "Syntax explanation",
                content:
                  "The page should have meaningful landmarks, reusable classes, responsive breakpoints, accessible links, and project cards that adapt to available width.",
              },
              {
                title: "Examples",
                content:
                  "A portfolio can include a hero section, About section, skills grid, project cards, experience timeline, and contact form.",
              },
              {
                title: "When / where to use",
                content:
                  "Use this project as a foundation for a personal developer portfolio or internship application website.",
              },
              {
                title: "Common mistakes",
                content:
                  "Avoid fixed-width layouts, poor contrast, missing alternative text, unclear navigation, excessive animations, and layouts that fail on mobile screens.",
              },
              {
                title: "Real-world usage",
                content:
                  "Developers use portfolio sites to showcase projects, technical skills, education, internships, achievements, and contact information to employers.",
              },
            ],
          },

          practicals: [
            {
              id: "portfolio-p1",
              title: "Build the Portfolio Header",
              instructions:
                "Create a semantic header with developer name and navigation links.",
              starterCode: "<!-- Build portfolio header -->",
              solution:
                "<header class=\"site-header\">\n  <a class=\"logo\" href=\"/\">Rahul Reddy</a>\n  <nav aria-label=\"Primary navigation\">\n    <a href=\"#about\">About</a>\n    <a href=\"#projects\">Projects</a>\n    <a href=\"#contact\">Contact</a>\n  </nav>\n</header>",
              checks: [
                { type: "contains", value: "<header" },
                { type: "contains", value: "<nav" },
                { type: "contains", value: "#projects" },
              ],
            },
            {
              id: "portfolio-p2",
              title: "Build the Hero Section",
              instructions:
                "Create a hero section containing a heading, description, and call-to-action.",
              starterCode: "<section class=\"hero\">\n  <!-- Add hero -->\n</section>",
              solution:
                "<section class=\"hero\">\n  <p>ECE Graduate & Developer</p>\n  <h1>Building practical digital experiences.</h1>\n  <p>I build frontend and full-stack projects while continuously improving my engineering skills.</p>\n  <a href=\"#projects\">View Projects</a>\n</section>",
              checks: [
                { type: "contains", value: "<section" },
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "#projects" },
              ],
            },
            {
              id: "portfolio-p3",
              title: "Build a Project Grid",
              instructions:
                "Create a responsive project grid with three project cards.",
              starterCode: "<section id=\"projects\">\n  <div class=\"projects-grid\">\n    <!-- Add projects -->\n  </div>\n</section>",
              solution:
                "<section id=\"projects\">\n  <h2>Projects</h2>\n  <div class=\"projects-grid\">\n    <article class=\"project-card\"><h3>DevFolio-AI</h3><p>AI-powered career platform.</p></article>\n    <article class=\"project-card\"><h3>QCA Converter</h3><p>Digital logic implementation project.</p></article>\n    <article class=\"project-card\"><h3>Street Light Saver</h3><p>LDR-based automatic lighting project.</p></article>\n  </div>\n</section>",
              checks: [
                { type: "contains", value: "projects-grid" },
                { type: "contains", value: "project-card" },
                { type: "contains", value: "DevFolio-AI" },
              ],
            },
            {
              id: "portfolio-p4",
              title: "Make the Project Grid Responsive",
              instructions:
                "Use CSS Grid to make project cards automatically adapt to screen width.",
              starterCode: ".projects-grid {\n  /* Add responsive grid */\n}",
              solution:
                ".projects-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 24px;\n}",
              checks: [
                { type: "contains", value: "display: grid" },
                { type: "contains", value: "auto-fit" },
                { type: "contains", value: "minmax" },
              ],
            },
            {
              id: "portfolio-p5",
              title: "Build the Contact Form",
              instructions:
                "Create an accessible contact form with name, email, message, and submit button.",
              starterCode: "<form>\n  <!-- Add fields -->\n</form>",
              solution:
                "<form action=\"/contact\" method=\"post\">\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\" type=\"text\" required>\n\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required>\n\n  <label for=\"message\">Message</label>\n  <textarea id=\"message\" name=\"message\" required></textarea>\n\n  <button type=\"submit\">Send Message</button>\n</form>",
              checks: [
                { type: "contains", value: "<label" },
                { type: "contains", value: 'type="email"' },
                { type: "contains", value: "<textarea" },
                { type: "contains", value: 'type="submit"' },
              ],
            },
            {
              id: "portfolio-p6",
              title: "Build the Complete Responsive Portfolio",
              instructions:
                "Combine semantic HTML, responsive navigation, hero, projects, contact form, and footer into a complete portfolio structure.",
              starterCode: "<!-- Build complete portfolio -->",
              solution:
                "<header class=\"site-header\">\n  <a href=\"/\">Rahul Reddy</a>\n  <nav><a href=\"#about\">About</a><a href=\"#projects\">Projects</a><a href=\"#contact\">Contact</a></nav>\n</header>\n<main>\n  <section id=\"about\"><h1>About Me</h1><p>ECE graduate and developer.</p></section>\n  <section id=\"projects\"><h2>Projects</h2><div class=\"projects-grid\"><article><h3>DevFolio-AI</h3></article></div></section>\n  <section id=\"contact\"><h2>Contact</h2><form><label for=\"email\">Email</label><input id=\"email\" type=\"email\" required><button type=\"submit\">Send</button></form></section>\n</main>\n<footer><p>© 2026 Rahul Reddy</p></footer>",
              checks: [
                { type: "contains", value: "<header" },
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<section" },
                { type: "contains", value: "projects-grid" },
                { type: "contains", value: "<form" },
                { type: "contains", value: "<footer>" },
              ],
            },
          ],

          quickChecks: [
            {
              question: "What should a portfolio demonstrate?",
              answer: "Practical skills, projects, experience, and professional capabilities.",
            },
            {
              question: "Why should a portfolio be responsive?",
              answer: "Users and recruiters may access it from different screen sizes.",
            },
            {
              question: "Which CSS systems are useful for portfolio layouts?",
              answer: "Flexbox and Grid.",
            },
            {
              question: "Why should project images have alt text?",
              answer: "To provide meaningful alternatives for users who cannot see them.",
            },
            {
              question: "Why use semantic landmarks?",
              answer: "They improve structure, accessibility, SEO, and maintainability.",
            },
            {
              question: "What should you test before publishing?",
              answer: "Responsive layouts, navigation, forms, accessibility, and visual consistency.",
            },
          ],
        },
      ],
    },
  ],
};

export default htmlCss;