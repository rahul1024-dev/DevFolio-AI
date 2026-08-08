import Professional from "./Professional";
import Modern from "./Modern";
import Minimal from "./Minimal";

function ResumePreview({ theme = "professional", resume }) {

  switch (theme.toLowerCase()) {

    case "professional":
      return <Professional data={resume} />;

    case "modern":
      return <Modern data={resume} />;

    case "minimal":
      return <Minimal data={resume} />;

    default:
      return <Professional data={resume} />;

  }

}

export default ResumePreview;