const html = {
  id: "html",
  name: "HTML",
  icon: "🌐",

  description:
    "Learn how webpages are structured using HTML, from basic elements to professional document structure.",

  levels: [
    {
      id: "basic",
      name: "Basic",
      description:
        "Build a strong foundation in HTML syntax, elements, attributes, text, navigation, media, lists, and tables.",

      topics: [
        // ============================================================
        // TOPIC 1
        // ============================================================
        {
          id: "html-introduction",
          title: "HTML Introduction",

          description:
            "Understand what HTML is, why it is used, how it works, and how to create your first webpage.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML stands for HyperText Markup Language. It is the standard markup language used to create and structure content on webpages. HTML tells the browser what different pieces of content represent, such as headings, paragraphs, images, links, lists, forms, and other webpage elements."
              },
              {
                title: "Why it is used",
                content:
                  "HTML provides the basic structure of a webpage. Without HTML, a browser would not have a structured document to display. HTML works together with CSS for presentation and JavaScript for behavior and interaction."
              },
              {
                title: "How it works",
                content:
                  "A browser reads an HTML document from top to bottom, identifies HTML elements, and builds a webpage from those elements. HTML elements are represented using tags such as <h1>, <p>, <a>, and <img>."
              },
              {
                title: "Syntax",
                content:
                  "A basic HTML element normally contains an opening tag, content, and a closing tag. For example: <p>Hello World</p>. Some elements, such as images, do not require a closing tag."
              },
              {
                title: "Syntax explanation",
                content:
                  "In <p>Hello World</p>, <p> is the opening tag, Hello World is the content, and </p> is the closing tag. Together they create a paragraph element."
              },
              {
                title: "Examples",
                content:
                  "Common HTML elements include <h1> for main headings, <p> for paragraphs, <a> for links, <img> for images, <ul> and <li> for lists, and <button> for buttons."
              },
              {
                title: "When / where to use",
                content:
                  "HTML is used whenever web content needs to be structured. It is used for websites, web applications, dashboards, portfolios, landing pages, forms, documentation, and browser-based interfaces."
              },
              {
                title: "Common mistakes",
                content:
                  "Common beginner mistakes include forgetting closing tags, incorrectly nesting elements, using invalid tag names, forgetting required attributes, and placing elements in inappropriate locations."
              },
              {
                title: "Real-world usage",
                content:
                  "Professional frontend developers use HTML to create semantic and accessible webpage structures. HTML is the foundation on which CSS, JavaScript, React, and other frontend technologies operate."
              }
            ]
          },

          practicals: [
            {
              id: "html-intro-practical-1",
              title: "Create your first HTML document",
              instructions:
                "Create a basic HTML document containing a heading that says 'Hello World'.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello World</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "Hello World" }
              ]
            },
            {
              id: "html-intro-practical-2",
              title: "Add a page title",
              instructions:
                "Create an HTML page with a title named 'My First Webpage'.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n\n</head>\n<body>\n  <h1>My Webpage</h1>\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Webpage</title>\n</head>\n<body>\n  <h1>My Webpage</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<title>" },
                { type: "contains", value: "My First Webpage" }
              ]
            },
            {
              id: "html-intro-practical-3",
              title: "Add a main heading",
              instructions:
                "Create a webpage with a main heading that says 'Welcome to My Website'.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Welcome to My Website</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "Welcome to My Website" }
              ]
            },
            {
              id: "html-intro-practical-4",
              title: "Add introductory content",
              instructions:
                "Create a heading and a paragraph introducing yourself.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<body>\n  <h1>About Me</h1>\n  <p>Hello, my name is Rahul.</p>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-intro-practical-5",
              title: "Create a simple profile page",
              instructions:
                "Build a simple profile page containing your name, role, and a short description.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Rahul Reddy</h1>\n  <h2>Full Stack Developer</h2>\n  <p>I am learning web development.</p>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-intro-practical-6",
              title: "Build an introductory webpage",
              instructions:
                "Create a webpage containing a title, heading, paragraph, list, and link.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Website</title>\n</head>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Website</title>\n</head>\n<body>\n  <h1>My Website</h1>\n  <p>Welcome to my website.</p>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n  </ul>\n  <a href=\"https://example.com\">Visit Website</a>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<title>" },
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" },
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "<a" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "What does HTML stand for?",
              answer: "HyperText Markup Language."
            },
            {
              question: "What is HTML used for?",
              answer: "HTML is used to structure webpage content."
            },
            {
              question: "Which tag creates the largest heading?",
              answer: "<h1> creates the main heading."
            },
            {
              question: "Which tag creates a paragraph?",
              answer: "<p> creates a paragraph."
            },
            {
              question: "What displays an HTML document?",
              answer: "A web browser reads and displays HTML."
            }
          ]
        },

        // ============================================================
        // TOPIC 2
        // ============================================================
        {
          id: "html-document-structure",
          title: "HTML Document Structure",

          description:
            "Understand the standard structure of an HTML document and the purpose of its main sections.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "Every professional HTML webpage follows a basic document structure. This structure tells the browser that the file is an HTML document and separates document information from content visible to users."
              },
              {
                title: "Why it is used",
                content:
                  "A standard structure keeps webpages organized, readable, maintainable, and compatible with browsers. It provides the correct place for metadata, stylesheets, scripts, and visible content."
              },
              {
                title: "How it works",
                content:
                  "An HTML document normally starts with <!DOCTYPE html>, followed by <html>. Inside <html>, the document is divided into <head> and <body>. The head contains document information while the body contains visible content."
              },
              {
                title: "Syntax",
                content:
                  "<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  Page content\n</body>\n</html>"
              },
              {
                title: "Syntax explanation",
                content:
                  "<!DOCTYPE html> identifies the document as modern HTML. <html> is the root element. <head> contains metadata. <title> defines the browser tab title. <body> contains visible webpage content."
              },
              {
                title: "Examples",
                content:
                  "A webpage can contain a UTF-8 character declaration and viewport metadata in the head, followed by headings, paragraphs, images, links, and other elements inside the body."
              },
              {
                title: "When / where to use",
                content:
                  "The standard document structure should be used for virtually every standalone HTML webpage and forms the foundation of larger frontend applications."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include putting visible content inside head, forgetting the title, omitting the doctype, or incorrectly nesting head and body."
              },
              {
                title: "Real-world usage",
                content:
                  "Professional websites use this structure for SEO metadata, responsive design, stylesheets, JavaScript files, accessibility features, analytics, and application content."
              }
            ]
          },

          practicals: [
            {
              id: "html-structure-practical-1",
              title: "Create standard structure",
              instructions:
                "Create a complete HTML document containing doctype, html, head, and body.",
              starterCode: "",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<!DOCTYPE html>" },
                { type: "contains", value: "<html>" },
                { type: "contains", value: "<head>" },
                { type: "contains", value: "<body>" }
              ]
            },
            {
              id: "html-structure-practical-2",
              title: "Add a document title",
              instructions:
                "Add the title 'My Portfolio' inside the head section.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n\n</head>\n<body>\n  <h1>My Portfolio</h1>\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Portfolio</title>\n</head>\n<body>\n  <h1>My Portfolio</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<title>My Portfolio</title>" }
              ]
            },
            {
              id: "html-structure-practical-3",
              title: "Place content inside body",
              instructions:
                "Create a heading and paragraph correctly inside the body.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>Webpage</title>\n</head>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>Webpage</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>This content belongs inside the body.</p>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-structure-practical-4",
              title: "Add character encoding",
              instructions:
                "Add a UTF-8 character encoding declaration inside head.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "charset=\"UTF-8\"" }
              ]
            },
            {
              id: "html-structure-practical-5",
              title: "Create a portfolio document",
              instructions:
                "Create a portfolio document with metadata, title, name, role, and description.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n\n</head>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Rahul's Portfolio</title>\n</head>\n<body>\n  <h1>Rahul Reddy</h1>\n  <p>Full Stack Developer</p>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<meta" },
                { type: "contains", value: "<title>" },
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-structure-practical-6",
              title: "Build a structured webpage",
              instructions:
                "Create a webpage containing header, main content, and footer sections.",
              starterCode:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>Website</title>\n</head>\n<body>\n\n</body>\n</html>",
              solution:
                "<!DOCTYPE html>\n<html>\n<head>\n  <title>Website</title>\n</head>\n<body>\n  <header>\n    <h1>My Website</h1>\n  </header>\n  <main>\n    <p>Welcome to my website.</p>\n  </main>\n  <footer>\n    <p>Copyright 2026</p>\n  </footer>\n</body>\n</html>",
              checks: [
                { type: "contains", value: "<header>" },
                { type: "contains", value: "<main>" },
                { type: "contains", value: "<footer>" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "What does <!DOCTYPE html> do?",
              answer: "It declares the document as an HTML document."
            },
            {
              question: "What is the root HTML element?",
              answer: "The <html> element is the root element."
            },
            {
              question: "What belongs inside head?",
              answer: "Metadata, title, resource links, and other document information."
            },
            {
              question: "Where does visible webpage content go?",
              answer: "Visible webpage content normally goes inside <body>."
            },
            {
              question: "What does title define?",
              answer: "It defines the title shown in the browser tab."
            }
          ]
        },

        // ============================================================
        // TOPIC 3
        // ============================================================
        {
          id: "html-elements-and-tags",
          title: "HTML Elements & Tags",

          description:
            "Learn the difference between HTML tags and elements, how elements are structured, and how elements can be nested.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML uses tags to mark up content. An HTML element is the complete structure formed by tags, attributes, and content. Elements can contain text or other HTML elements."
              },
              {
                title: "Why it is used",
                content:
                  "Elements allow browsers to understand the meaning and structure of webpage content. Different elements represent different types of content."
              },
              {
                title: "How it works",
                content:
                  "The browser parses HTML tags and creates a document structure. Elements can be nested inside one another to create parent-child relationships."
              },
              {
                title: "Syntax",
                content:
                  "A normal element can be written as <p>Text content</p>. Elements such as <img> and <br> do not require traditional closing tags."
              },
              {
                title: "Syntax explanation",
                content:
                  "The opening tag starts the element, content appears between the tags, and the closing tag ends the element. Proper nesting means child elements are closed before their parents."
              },
              {
                title: "Examples",
                content:
                  "Examples include <h1>Heading</h1>, <p>Paragraph</p>, <strong>Important</strong>, <a href=\"/\">Link</a>, and nested structures such as <article><h2>Title</h2></article>."
              },
              {
                title: "When / where to use",
                content:
                  "Use HTML elements whenever you need to represent structured webpage content such as text, navigation, media, forms, sections, and interactive controls."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include incorrectly nested tags, misspelled tags, missing closing tags, and using elements based only on their visual appearance."
              },
              {
                title: "Real-world usage",
                content:
                  "Professional webpages contain hundreds or thousands of HTML elements representing navigation, content, forms, product information, articles, dashboards, and application interfaces."
              }
            ]
          },

          practicals: [
            {
              id: "html-elements-practical-1",
              title: "Create a paragraph element",
              instructions: "Create a paragraph containing 'Learning HTML'.",
              starterCode: "",
              solution: "<p>Learning HTML</p>",
              checks: [
                { type: "contains", value: "<p>" },
                { type: "contains", value: "Learning HTML" }
              ]
            },
            {
              id: "html-elements-practical-2",
              title: "Create nested elements",
              instructions:
                "Create an article containing an h2 heading and paragraph.",
              starterCode: "",
              solution:
                "<article>\n  <h2>HTML Basics</h2>\n  <p>HTML structures web content.</p>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-elements-practical-3",
              title: "Create a strong element",
              instructions:
                "Create a paragraph containing strongly important text.",
              starterCode: "",
              solution:
                "<p><strong>Important information</strong> is shown here.</p>",
              checks: [
                { type: "contains", value: "<strong>" },
                { type: "contains", value: "Important information" }
              ]
            },
            {
              id: "html-elements-practical-4",
              title: "Create a navigation element",
              instructions:
                "Create a navigation area containing a link named Home.",
              starterCode: "",
              solution:
                "<nav>\n  <a href=\"/\">Home</a>\n</nav>",
              checks: [
                { type: "contains", value: "<nav>" },
                { type: "contains", value: "<a" },
                { type: "contains", value: "Home" }
              ]
            },
            {
              id: "html-elements-practical-5",
              title: "Build an article",
              instructions:
                "Create an article with a heading, paragraph, and link.",
              starterCode: "",
              solution:
                "<article>\n  <h2>Learn HTML</h2>\n  <p>HTML is essential for web development.</p>\n  <a href=\"/learn-html\">Start Learning</a>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
                { type: "contains", value: "<a" }
              ]
            },
            {
              id: "html-elements-practical-6",
              title: "Build a content section",
              instructions:
                "Create a section containing a heading, paragraph, list, and link.",
              starterCode: "",
              solution:
                "<section>\n  <h2>Web Development</h2>\n  <p>Learn the foundations of web development.</p>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n  </ul>\n  <a href=\"/courses\">View Courses</a>\n</section>",
              checks: [
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" },
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "<a" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "What is an HTML tag?",
              answer: "A tag is markup written inside angle brackets."
            },
            {
              question: "What is an HTML element?",
              answer:
                "An element is the complete HTML structure created by tags and content."
            },
            {
              question: "Can HTML elements be nested?",
              answer: "Yes. Elements can contain other elements."
            },
            {
              question: "What does proper nesting mean?",
              answer:
                "Inner elements must close before their parent elements."
            },
            {
              question: "Give an example of an inline element.",
              answer: "<span>, <strong>, and <a> are common inline elements."
            }
          ]
        },

        // ============================================================
        // TOPIC 4
        // ============================================================
        {
          id: "html-attributes",
          title: "HTML Attributes",

          description:
            "Learn how HTML attributes provide additional information and control the behavior or identity of HTML elements.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML attributes provide additional information about an HTML element. They are written inside the opening tag and usually use a name and value."
              },
              {
                title: "Why it is used",
                content:
                  "Attributes allow developers to customize elements and provide extra information. For example, href tells a link where to navigate and src tells an image where its file is located."
              },
              {
                title: "How it works",
                content:
                  "An attribute is normally written inside an opening tag using the format attribute=\"value\". Multiple attributes can be added to the same element."
              },
              {
                title: "Syntax",
                content:
                  "The basic syntax is name=\"value\". For example: <a href=\"/about\">About</a>."
              },
              {
                title: "Syntax explanation",
                content:
                  "In <img src=\"photo.jpg\" alt=\"Profile photo\">, src specifies the image location and alt provides alternative text."
              },
              {
                title: "Examples",
                content:
                  "Common attributes include id, class, title, href, src, alt, type, name, value, placeholder, disabled, required, and target."
              },
              {
                title: "When / where to use",
                content:
                  "Attributes are used for navigation, accessibility, styling hooks, forms, images, JavaScript behavior, testing, and document identification."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include forgetting quotation marks, misspelling attribute names, using duplicate ids, and placing attributes outside the opening tag."
              },
              {
                title: "Real-world usage",
                content:
                  "Professional applications rely heavily on attributes for forms, navigation, accessibility, CSS classes, JavaScript selection, responsive images, and automated testing."
              }
            ]
          },

          practicals: [
            {
              id: "html-attributes-practical-1",
              title: "Add an id",
              instructions:
                "Create a heading with the id 'main-title'.",
              starterCode: "",
              solution:
                "<h1 id=\"main-title\">Welcome</h1>",
              checks: [
                { type: "contains", value: "id=\"main-title\"" },
                { type: "contains", value: "<h1>" }
              ]
            },
            {
              id: "html-attributes-practical-2",
              title: "Add a class",
              instructions:
                "Create a paragraph with the class 'intro-text'.",
              starterCode: "",
              solution:
                "<p class=\"intro-text\">Welcome to my website.</p>",
              checks: [
                { type: "contains", value: "class=\"intro-text\"" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-attributes-practical-3",
              title: "Create a link",
              instructions:
                "Create a link to https://example.com named 'Visit Example'.",
              starterCode: "",
              solution:
                "<a href=\"https://example.com\">Visit Example</a>",
              checks: [
                { type: "contains", value: "href=\"https://example.com\"" },
                { type: "contains", value: "Visit Example" }
              ]
            },
            {
              id: "html-attributes-practical-4",
              title: "Create an accessible image",
              instructions:
                "Create an image using profile.jpg with meaningful alternative text.",
              starterCode: "",
              solution:
                "<img src=\"profile.jpg\" alt=\"Profile photo\">",
              checks: [
                { type: "contains", value: "src=\"profile.jpg\"" },
                { type: "contains", value: "alt=\"Profile photo\"" }
              ]
            },
            {
              id: "html-attributes-practical-5",
              title: "Use multiple attributes",
              instructions:
                "Create an input with type text, id username, and class form-input.",
              starterCode: "",
              solution:
                "<input type=\"text\" id=\"username\" class=\"form-input\">",
              checks: [
                { type: "contains", value: "type=\"text\"" },
                { type: "contains", value: "id=\"username\"" },
                { type: "contains", value: "class=\"form-input\"" }
              ]
            },
            {
              id: "html-attributes-practical-6",
              title: "Create a required email field",
              instructions:
                "Create an email input with a placeholder and required attribute.",
              starterCode: "",
              solution:
                "<input type=\"email\" placeholder=\"Enter your email\" required>",
              checks: [
                { type: "contains", value: "type=\"email\"" },
                { type: "contains", value: "placeholder=\"Enter your email\"" },
                { type: "contains", value: "required" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "What is an HTML attribute?",
              answer:
                "It provides additional information about an HTML element."
            },
            {
              question: "Where are attributes written?",
              answer:
                "Attributes are written inside an element's opening tag."
            },
            {
              question: "What does href do?",
              answer: "It specifies the destination of a link."
            },
            {
              question: "What is alt used for?",
              answer:
                "It provides alternative text describing an image."
            },
            {
              question: "What is the difference between id and class?",
              answer:
                "id identifies an element; class groups elements that share a name."
            }
          ]
        },

        // ============================================================
        // TOPIC 5
        // ============================================================
        {
          id: "html-headings-and-paragraphs",
          title: "HTML Headings & Paragraphs",

          description:
            "Learn how to organize webpage content using heading levels and paragraphs while maintaining a clear document hierarchy.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "Headings and paragraphs are important HTML elements for organizing written content. Headings define the structure and hierarchy of a webpage, while paragraphs contain blocks of readable text."
              },
              {
                title: "Why it is used",
                content:
                  "Headings divide content into meaningful sections and help users understand the structure of a page. Paragraphs organize related sentences into readable blocks."
              },
              {
                title: "How it works",
                content:
                  "HTML provides six heading levels: h1, h2, h3, h4, h5, and h6. The h1 heading represents the highest-level heading, while h6 represents the lowest."
              },
              {
                title: "Syntax",
                content:
                  "<h1>Main Heading</h1>\n<h2>Section Heading</h2>\n<p>This is a paragraph.</p>"
              },
              {
                title: "Syntax explanation",
                content:
                  "Heading tags represent levels in the document hierarchy. The p element creates a paragraph. Heading levels should represent structure rather than simply visual size."
              },
              {
                title: "Examples",
                content:
                  "A page can contain <h1>My Career</h1>, followed by <h2>Education</h2> and <p>I studied Electronics and Communication Engineering.</p>."
              },
              {
                title: "When / where to use",
                content:
                  "Use headings whenever content needs to be divided into sections or subsections. Use paragraphs for normal blocks of written content."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include using headings only to make text larger, creating an unclear hierarchy, and using headings where paragraphs would be more appropriate."
              },
              {
                title: "Real-world usage",
                content:
                  "Professional webpages use headings and paragraphs throughout articles, documentation, portfolios, product pages, dashboards, blogs, and landing pages."
              }
            ]
          },

          practicals: [
            {
              id: "html-headings-practical-1",
              title: "Create a main heading",
              instructions:
                "Create an h1 heading that says 'Web Development'.",
              starterCode: "",
              solution:
                "<h1>Web Development</h1>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "Web Development" }
              ]
            },
            {
              id: "html-headings-practical-2",
              title: "Create a paragraph",
              instructions:
                "Create a paragraph explaining that HTML structures webpages.",
              starterCode: "",
              solution:
                "<p>HTML is used to structure webpages.</p>",
              checks: [
                { type: "contains", value: "<p>" },
                {
                  type: "contains",
                  value: "HTML is used to structure webpages."
                }
              ]
            },
            {
              id: "html-headings-practical-3",
              title: "Create heading hierarchy",
              instructions:
                "Create h1 Web Development, h2 Frontend Development, and h3 HTML.",
              starterCode: "",
              solution:
                "<h1>Web Development</h1>\n<h2>Frontend Development</h2>\n<h3>HTML</h3>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<h3>" }
              ]
            },
            {
              id: "html-headings-practical-4",
              title: "Create multiple sections",
              instructions:
                "Create a main heading and two section headings, each followed by a paragraph.",
              starterCode: "",
              solution:
                "<h1>My Career</h1>\n<h2>Education</h2>\n<p>I studied Electronics and Communication Engineering.</p>\n<h2>Skills</h2>\n<p>I am learning full stack development.</p>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-headings-practical-5",
              title: "Build an article introduction",
              instructions:
                "Create an article with a main heading and two paragraphs.",
              starterCode: "",
              solution:
                "<article>\n  <h1>Learning Web Development</h1>\n  <p>Web development is an important technology skill.</p>\n  <p>HTML provides the structure of a webpage.</p>\n</article>",
              checks: [
                { type: "contains", value: "<article>" },
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<p>" }
              ]
            },
            {
              id: "html-headings-practical-6",
              title: "Build nested sections",
              instructions:
                "Create an h1, h2, and two h3 subsection headings.",
              starterCode: "",
              solution:
                "<h1>Full Stack Development</h1>\n<h2>Frontend</h2>\n<h3>HTML</h3>\n<h3>CSS</h3>",
              checks: [
                { type: "contains", value: "<h1>" },
                { type: "contains", value: "<h2>" },
                { type: "contains", value: "<h3>" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "How many HTML heading levels exist?",
              answer: "There are six heading levels, from h1 to h6."
            },
            {
              question: "What is the highest heading level?",
              answer: "h1 is the highest-level heading."
            },
            {
              question: "Which element creates a paragraph?",
              answer: "The <p> element creates a paragraph."
            },
            {
              question: "Should headings only be used to make text larger?",
              answer:
                "No. Headings should represent the logical structure of content."
            },
            {
              question: "Why is heading hierarchy important?",
              answer:
                "It improves document structure, accessibility, and content understanding."
            }
          ]
        },

        // ============================================================
        // TOPIC 6
        // ============================================================
        {
          id: "html-text-formatting",
          title: "HTML Text Formatting",

          description:
            "Learn how to emphasize, highlight, modify, and structure text using HTML formatting and semantic elements.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML provides elements for giving text meaning or special presentation, including strong importance, emphasis, highlighting, inserted content, deleted content, subscript, and superscript."
              },
              {
                title: "Why it is used",
                content:
                  "Text formatting helps communicate meaning, emphasis, changes, important information, and special notation."
              },
              {
                title: "How it works",
                content:
                  "Semantic formatting elements tell browsers and assistive technologies what the text means. CSS can be used when the goal is purely visual styling."
              },
              {
                title: "Syntax",
                content:
                  "<strong>Important</strong>\n<em>Emphasized</em>\n<mark>Highlighted</mark>\n<small>Fine print</small>"
              },
              {
                title: "Syntax explanation",
                content:
                  "strong represents strong importance, em represents emphasis, mark highlights relevant text, and small represents side comments or fine print."
              },
              {
                title: "Examples",
                content:
                  "Other formatting elements include <b>, <i>, <del>, <ins>, <sub>, <sup>, <br>, and <hr>. Developers should select elements according to meaning."
              },
              {
                title: "When / where to use",
                content:
                  "Use formatting elements in articles, documentation, product pages, pricing information, educational content, technical documents, and changelogs."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include using <br> repeatedly for spacing, using <b> when strong importance is intended, and using formatting elements only for visual styling."
              },
              {
                title: "Real-world usage",
                content:
                  "Text formatting is used throughout articles, documentation, product pages, pricing pages, educational websites, changelogs, and technical documentation."
              }
            ]
          },

          practicals: [
            {
              id: "html-formatting-practical-1",
              title: "Create strong text",
              instructions:
                "Create a paragraph where 'Important' is marked as strongly important.",
              starterCode: "",
              solution:
                "<p><strong>Important</strong> information goes here.</p>",
              checks: [
                { type: "contains", value: "<strong>" },
                { type: "contains", value: "Important" }
              ]
            },
            {
              id: "html-formatting-practical-2",
              title: "Create emphasized text",
              instructions:
                "Create a paragraph containing emphasized text.",
              starterCode: "",
              solution:
                "<p><em>This text is emphasized.</em></p>",
              checks: [
                { type: "contains", value: "<em>" }
              ]
            },
            {
              id: "html-formatting-practical-3",
              title: "Highlight text",
              instructions:
                "Highlight the word 'Featured' using the mark element.",
              starterCode: "",
              solution:
                "<p><mark>Featured</mark> product</p>",
              checks: [
                { type: "contains", value: "<mark>" },
                { type: "contains", value: "Featured" }
              ]
            },
            {
              id: "html-formatting-practical-4",
              title: "Show a changed price",
              instructions:
                "Show an old price as deleted and a new price as inserted.",
              starterCode: "",
              solution:
                "<p><del>₹999</del> <ins>₹699</ins></p>",
              checks: [
                { type: "contains", value: "<del>" },
                { type: "contains", value: "<ins>" }
              ]
            },
            {
              id: "html-formatting-practical-5",
              title: "Create mathematical notation",
              instructions:
                "Create H2O using subscript and x2 using superscript.",
              starterCode: "",
              solution:
                "<p>H<sub>2</sub>O</p>\n<p>x<sup>2</sup></p>",
              checks: [
                { type: "contains", value: "<sub>" },
                { type: "contains", value: "<sup>" }
              ]
            },
            {
              id: "html-formatting-practical-6",
              title: "Build formatted information",
              instructions:
                "Create a paragraph using strong, emphasis, mark, and small elements.",
              starterCode: "",
              solution:
                "<p><strong>Important:</strong> Read this <em>carefully</em>.</p>\n<p><mark>Updated</mark> <small>October 2026</small></p>",
              checks: [
                { type: "contains", value: "<strong>" },
                { type: "contains", value: "<em>" },
                { type: "contains", value: "<mark>" },
                { type: "contains", value: "<small>" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "What does strong represent?",
              answer: "Strong represents text with strong importance."
            },
            {
              question: "What does em represent?",
              answer: "em represents emphasized text."
            },
            {
              question: "What does mark do?",
              answer: "mark highlights text that is relevant in context."
            },
            {
              question: "What does del represent?",
              answer: "del represents deleted or removed content."
            },
            {
              question: "What are sub and sup used for?",
              answer: "They represent subscript and superscript text."
            }
          ]
        },

        // ============================================================
        // TOPIC 7
        // ============================================================
        {
          id: "html-links-and-navigation",
          title: "HTML Links & Navigation",

          description:
            "Learn how to create links, navigate between pages, link to sections, and build basic website navigation.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML links are created using the <a> anchor element. Links allow users to move between webpages, sections of a page, files, email addresses, and other resources."
              },
              {
                title: "Why it is used",
                content:
                  "Links are essential for website navigation. They connect pages together and allow users to access related resources and content."
              },
              {
                title: "How it works",
                content:
                  "The href attribute specifies the destination of the link. When a user activates the link, the browser navigates to the specified destination."
              },
              {
                title: "Syntax",
                content:
                  "<a href=\"https://example.com\">Visit Example</a>"
              },
              {
                title: "Syntax explanation",
                content:
                  "The a element creates the link. href contains the destination URL. The text between the opening and closing tags is the clickable link text."
              },
              {
                title: "Examples",
                content:
                  "Links can point to another page, a section using an id, an external website, an email address, or a downloadable resource."
              },
              {
                title: "When / where to use",
                content:
                  "Use links for navigation menus, articles, related pages, documentation, external references, contact links, downloads, and internal page navigation."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include missing href values, unclear link text, broken URLs, using buttons for navigation, and opening external links in new tabs without considering security."
              },
              {
                title: "Real-world usage",
                content:
                  "Every major website uses links for navigation, search results, product pages, documentation, account pages, articles, resources, and external services."
              }
            ]
          },

          practicals: [
            {
              id: "html-links-practical-1",
              title: "Create a basic link",
              instructions:
                "Create a link to https://example.com named 'Visit Example'.",
              starterCode: "",
              solution:
                "<a href=\"https://example.com\">Visit Example</a>",
              checks: [
                { type: "contains", value: "<a" },
                { type: "contains", value: "href=\"https://example.com\"" },
                { type: "contains", value: "Visit Example" }
              ]
            },
            {
              id: "html-links-practical-2",
              title: "Create an internal link",
              instructions:
                "Create a link to the /about page named 'About Us'.",
              starterCode: "",
              solution:
                "<a href=\"/about\">About Us</a>",
              checks: [
                { type: "contains", value: "href=\"/about\"" },
                { type: "contains", value: "About Us" }
              ]
            },
            {
              id: "html-links-practical-3",
              title: "Create page navigation",
              instructions:
                "Create navigation containing Home, About, and Contact links.",
              starterCode:
                "<nav>\n\n</nav>",
              solution:
                "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",
              checks: [
                { type: "contains", value: "<nav>" },
                { type: "contains", value: "Home" },
                { type: "contains", value: "About" },
                { type: "contains", value: "Contact" }
              ]
            },
            {
              id: "html-links-practical-4",
              title: "Link to a page section",
              instructions:
                "Create a link that jumps to an element with the id 'projects'.",
              starterCode:
                "<a href=\"\">View Projects</a>\n\n<section id=\"projects\">\n  <h2>Projects</h2>\n</section>",
              solution:
                "<a href=\"#projects\">View Projects</a>\n\n<section id=\"projects\">\n  <h2>Projects</h2>\n</section>",
              checks: [
                { type: "contains", value: "href=\"#projects\"" },
                { type: "contains", value: "id=\"projects\"" }
              ]
            },
            {
              id: "html-links-practical-5",
              title: "Create an email link",
              instructions:
                "Create a contact link that opens an email to hello@example.com.",
              starterCode: "",
              solution:
                "<a href=\"mailto:hello@example.com\">Email Us</a>",
              checks: [
                { type: "contains", value: "mailto:hello@example.com" },
                { type: "contains", value: "Email Us" }
              ]
            },
            {
              id: "html-links-practical-6",
              title: "Build a complete navigation",
              instructions:
                "Create a navigation with Home, About, Projects, Contact, and an external GitHub link.",
              starterCode:
                "<nav>\n\n</nav>",
              solution:
                "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n  <a href=\"/projects\">Projects</a>\n  <a href=\"/contact\">Contact</a>\n  <a href=\"https://github.com\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>\n</nav>",
              checks: [
                { type: "contains", value: "<nav>" },
                { type: "contains", value: "Home" },
                { type: "contains", value: "About" },
                { type: "contains", value: "Projects" },
                { type: "contains", value: "Contact" },
                { type: "contains", value: "GitHub" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "Which element creates a link?",
              answer: "The <a> element creates a hyperlink."
            },
            {
              question: "What does href specify?",
              answer: "href specifies the destination of a link."
            },
            {
              question: "How do you link to an element on the same page?",
              answer: "Use href with the target element's id, such as href=\"#projects\"."
            },
            {
              question: "How do you create an email link?",
              answer: "Use a mailto URL such as mailto:hello@example.com."
            },
            {
              question: "What element is commonly used for navigation?",
              answer: "The <nav> element represents a navigation section."
            }
          ]
        },

        // ============================================================
        // TOPIC 8
        // ============================================================
        {
          id: "html-images-multimedia",
          title: "HTML Images & Multimedia",

          description:
            "Learn how to add images, responsive images, audio, video, captions, and other multimedia content to webpages.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML provides elements for displaying images and embedding multimedia content such as audio and video. The <img> element is used for images, while <audio> and <video> are used for media playback."
              },
              {
                title: "Why it is used",
                content:
                  "Images and multimedia make webpages more informative, engaging, and useful. Images can explain products, illustrate articles, show profiles, or communicate information visually."
              },
              {
                title: "How it works",
                content:
                  "The browser reads the HTML multimedia element and loads the referenced media resource. For an image, src identifies the image file and alt provides alternative text. Audio and video can use src or one or more source elements."
              },
              {
                title: "Syntax",
                content:
                  "<img src=\"image.jpg\" alt=\"Description\">\n<audio controls src=\"audio.mp3\"></audio>\n<video controls src=\"video.mp4\"></video>"
              },
              {
                title: "Syntax explanation",
                content:
                  "src specifies the media location. alt describes an image. The controls attribute tells the browser to display playback controls. width and height can provide dimensions, while loading=\"lazy\" can defer suitable image loading."
              },
              {
                title: "Examples",
                content:
                  "Images can use img, audio can contain source elements, and video can provide one or more source files. The picture element can provide different image resources for different screen conditions."
              },
              {
                title: "When / where to use",
                content:
                  "Use images for photographs, icons, diagrams, product images, profile pictures, banners, and illustrations. Use audio and video for tutorials, demonstrations, courses, podcasts, and presentations."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include missing alt text, incorrect image paths, extremely large media files, forgetting controls when needed, unnecessary autoplay, and providing poor media alternatives."
              },
              {
                title: "Real-world usage",
                content:
                  "Modern websites use HTML multimedia elements for product pages, portfolios, news articles, online courses, documentation, blogs, social platforms, and business websites."
              }
            ]
          },

          practicals: [
            {
              id: "html-images-multimedia-practical-1",
              title: "Add a basic image",
              instructions:
                "Create an image using profile.jpg as the source and meaningful alternative text.",
              starterCode: "<!-- Add your image below -->",
              solution:
                "<img src=\"profile.jpg\" alt=\"Profile photo\">",
              checks: [
                { type: "contains", value: "<img" },
                { type: "contains", value: "src=\"profile.jpg\"" },
                { type: "contains", value: "alt=\"Profile photo\"" }
              ]
            },
            {
              id: "html-images-multimedia-practical-2",
              title: "Create a product image",
              instructions:
                "Create an image for a laptop product using laptop.jpg and suitable alternative text.",
              starterCode:
                "<section>\n  <h2>Laptop</h2>\n  <!-- Add the product image here -->\n</section>",
              solution:
                "<section>\n  <h2>Laptop</h2>\n  <img src=\"laptop.jpg\" alt=\"Laptop computer product image\">\n</section>",
              checks: [
                { type: "contains", value: "<img" },
                { type: "contains", value: "src=\"laptop.jpg\"" },
                {
                  type: "contains",
                  value: "alt=\"Laptop computer product image\""
                }
              ]
            },
            {
              id: "html-images-multimedia-practical-3",
              title: "Add image dimensions",
              instructions:
                "Create a website banner using banner.jpg with width 800 and height 300.",
              starterCode: "<!-- Create the banner image -->",
              solution:
                "<img src=\"banner.jpg\" alt=\"Website banner\" width=\"800\" height=\"300\">",
              checks: [
                { type: "contains", value: "<img" },
                { type: "contains", value: "src=\"banner.jpg\"" },
                { type: "contains", value: "width=\"800\"" },
                { type: "contains", value: "height=\"300\"" }
              ]
            },
            {
              id: "html-images-multimedia-practical-4",
              title: "Embed audio",
              instructions:
                "Create an audio player for intro.mp3 with browser playback controls.",
              starterCode: "<!-- Add the audio player -->",
              solution:
                "<audio controls>\n  <source src=\"intro.mp3\" type=\"audio/mpeg\">\n</audio>",
              checks: [
                { type: "contains", value: "<audio" },
                { type: "contains", value: "controls" },
                { type: "contains", value: "<source" },
                { type: "contains", value: "src=\"intro.mp3\"" }
              ]
            },
            {
              id: "html-images-multimedia-practical-5",
              title: "Embed video",
              instructions:
                "Create a video player for tutorial.mp4 with controls and width 640.",
              starterCode: "<!-- Add the video player -->",
              solution:
                "<video controls width=\"640\">\n  <source src=\"tutorial.mp4\" type=\"video/mp4\">\n</video>",
              checks: [
                { type: "contains", value: "<video" },
                { type: "contains", value: "controls" },
                { type: "contains", value: "width=\"640\"" },
                { type: "contains", value: "src=\"tutorial.mp4\"" }
              ]
            },
            {
              id: "html-images-multimedia-practical-6",
              title: "Build a multimedia section",
              instructions:
                "Create a section containing a heading, accessible image, audio player, and video player.",
              starterCode:
                "<section>\n  <h2>Media Gallery</h2>\n  <!-- Add image, audio, and video -->\n</section>",
              solution:
                "<section>\n  <h2>Media Gallery</h2>\n  <img src=\"gallery.jpg\" alt=\"Media gallery preview\">\n  <audio controls>\n    <source src=\"welcome.mp3\" type=\"audio/mpeg\">\n  </audio>\n  <video controls width=\"640\">\n    <source src=\"welcome.mp4\" type=\"video/mp4\">\n  </video>\n</section>",
              checks: [
                { type: "contains", value: "<section>" },
                { type: "contains", value: "<h2>Media Gallery</h2>" },
                { type: "contains", value: "<img" },
                { type: "contains", value: "<audio" },
                { type: "contains", value: "<video" },
                { type: "contains", value: "controls" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "Which HTML element displays an image?",
              answer: "The <img> element displays an image."
            },
            {
              question: "What does src specify?",
              answer: "It specifies the location of the media resource."
            },
            {
              question: "Why is alt text important?",
              answer:
                "It provides alternative text when an image cannot be seen."
            },
            {
              question: "Which elements are used for audio and video?",
              answer: "HTML provides <audio> and <video>."
            },
            {
              question: "What does controls do?",
              answer: "It tells the browser to display playback controls."
            }
          ]
        },

        // ============================================================
        // TOPIC 9
        // ============================================================
        {
          id: "html-lists",
          title: "HTML Lists",

          description:
            "Learn how to create unordered, ordered, and description lists for organizing related information.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML provides list elements for grouping related items. The main list types are unordered lists using ul, ordered lists using ol, and description lists using dl."
              },
              {
                title: "Why it is used",
                content:
                  "Lists make related information easier to read, understand, scan, and navigate. They are commonly used for menus, features, instructions, requirements, and grouped information."
              },
              {
                title: "How it works",
                content:
                  "An unordered or ordered list contains list item elements represented by li. Description lists use dt for terms and dd for their descriptions."
              },
              {
                title: "Syntax",
                content:
                  "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<ol>\n  <li>Open the page</li>\n  <li>Submit the form</li>\n</ol>"
              },
              {
                title: "Syntax explanation",
                content:
                  "ul creates an unordered list, ol creates an ordered list, and li represents an individual list item. The order of items matters in ol but not normally in ul."
              },
              {
                title: "Examples",
                content:
                  "Unordered lists can represent skills. Ordered lists can represent instructions. Description lists can represent terms and their definitions."
              },
              {
                title: "When / where to use",
                content:
                  "Use lists for navigation menus, feature lists, shopping items, steps, requirements, FAQs, technical definitions, and grouped information."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include placing text directly inside ul or ol without li elements, using ordered lists when order has no meaning, and using lists only to create visual indentation."
              },
              {
                title: "Real-world usage",
                content:
                  "Lists are common in navigation menus, product pages, documentation, blogs, search results, dashboards, checkout pages, and educational websites."
              }
            ]
          },

          practicals: [
            {
              id: "html-lists-practical-1",
              title: "Create an unordered list",
              instructions:
                "Create an unordered list containing HTML, CSS, and JavaScript.",
              starterCode: "<!-- Create your list -->",
              solution:
                "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>",
              checks: [
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "<li>HTML</li>" },
                { type: "contains", value: "<li>CSS</li>" },
                { type: "contains", value: "<li>JavaScript</li>" }
              ]
            },
            {
              id: "html-lists-practical-2",
              title: "Create an ordered list",
              instructions:
                "Create an ordered list containing three steps for learning HTML.",
              starterCode: "",
              solution:
                "<ol>\n  <li>Learn elements</li>\n  <li>Practice syntax</li>\n  <li>Build webpages</li>\n</ol>",
              checks: [
                { type: "contains", value: "<ol>" },
                { type: "contains", value: "<li>Learn elements</li>" },
                { type: "contains", value: "<li>Practice syntax</li>" }
              ]
            },
            {
              id: "html-lists-practical-3",
              title: "Create a skills list",
              instructions:
                "Create an unordered list of HTML, CSS, JavaScript, and React skills.",
              starterCode: "",
              solution:
                "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n  <li>React</li>\n</ul>",
              checks: [
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "HTML" },
                { type: "contains", value: "CSS" },
                { type: "contains", value: "JavaScript" },
                { type: "contains", value: "React" }
              ]
            },
            {
              id: "html-lists-practical-4",
              title: "Create a navigation list",
              instructions:
                "Create a navigation menu using an unordered list and three links.",
              starterCode:
                "<nav>\n  <ul>\n\n  </ul>\n</nav>",
              solution:
                "<nav>\n  <ul>\n    <li><a href=\"/\">Home</a></li>\n    <li><a href=\"/about\">About</a></li>\n    <li><a href=\"/contact\">Contact</a></li>\n  </ul>\n</nav>",
              checks: [
                { type: "contains", value: "<nav>" },
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "<li>" },
                { type: "contains", value: "<a" }
              ]
            },
            {
              id: "html-lists-practical-5",
              title: "Create a description list",
              instructions:
                "Create a description list defining HTML and CSS.",
              starterCode: "",
              solution:
                "<dl>\n  <dt>HTML</dt>\n  <dd>Structures webpage content.</dd>\n  <dt>CSS</dt>\n  <dd>Controls webpage presentation.</dd>\n</dl>",
              checks: [
                { type: "contains", value: "<dl>" },
                { type: "contains", value: "<dt>" },
                { type: "contains", value: "<dd>" },
                { type: "contains", value: "HTML" },
                { type: "contains", value: "CSS" }
              ]
            },
            {
              id: "html-lists-practical-6",
              title: "Build a course outline",
              instructions:
                "Create an ordered course outline with HTML, CSS, and JavaScript sections. Include two HTML topics as nested list items.",
              starterCode:
                "<ol>\n\n</ol>",
              solution:
                "<ol>\n  <li>HTML\n    <ul>\n      <li>Elements</li>\n      <li>Attributes</li>\n    </ul>\n  </li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>",
              checks: [
                { type: "contains", value: "<ol>" },
                { type: "contains", value: "<ul>" },
                { type: "contains", value: "Elements" },
                { type: "contains", value: "Attributes" },
                { type: "contains", value: "JavaScript" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "Which element creates an unordered list?",
              answer: "The <ul> element creates an unordered list."
            },
            {
              question: "Which element creates an ordered list?",
              answer: "The <ol> element creates an ordered list."
            },
            {
              question: "Which element represents a list item?",
              answer: "The <li> element represents a list item."
            },
            {
              question: "What are dl, dt, and dd used for?",
              answer: "They create description lists, terms, and descriptions."
            },
            {
              question: "When should an ordered list be used?",
              answer:
                "Use it when the sequence or order of items is meaningful."
            }
          ]
        },

        // ============================================================
        // TOPIC 10
        // ============================================================
        {
          id: "html-basic-tables",
          title: "HTML Tables",

          description:
            "Learn how to create structured tables using rows, headers, cells, captions, and table sections.",

          lesson: {
            sections: [
              {
                title: "Explanation",
                content:
                  "HTML tables are used to represent structured tabular data. A table is made up of rows and cells, with table header cells used to describe columns or rows."
              },
              {
                title: "Why it is used",
                content:
                  "Tables are useful when information has a genuine row-and-column relationship. Examples include schedules, reports, invoices, comparison data, and structured records."
              },
              {
                title: "How it works",
                content:
                  "The table element contains rows represented by tr. Header cells use th and normal data cells use td. Tables can also contain caption, thead, tbody, and tfoot sections."
              },
              {
                title: "Syntax",
                content:
                  "<table>\n  <tr>\n    <th>Name</th>\n    <th>Role</th>\n  </tr>\n  <tr>\n    <td>Rahul</td>\n    <td>Developer</td>\n  </tr>\n</table>"
              },
              {
                title: "Syntax explanation",
                content:
                  "table creates the table, tr creates a row, th creates a header cell, and td creates a data cell. The number and relationship of cells should form a meaningful table structure."
              },
              {
                title: "Examples",
                content:
                  "Tables can represent employee information, product comparisons, student marks, invoices, schedules, pricing plans, and reports."
              },
              {
                title: "When / where to use",
                content:
                  "Use tables when information naturally belongs in rows and columns. Do not use tables only to position elements on a webpage."
              },
              {
                title: "Common mistakes",
                content:
                  "Common mistakes include using tables for page layout, missing header cells, inconsistent columns, poorly structured data, and omitting useful captions."
              },
              {
                title: "Real-world usage",
                content:
                  "Tables are used in admin dashboards, financial reports, invoices, analytics pages, product comparisons, educational systems, and business applications."
              }
            ]
          },

          practicals: [
            {
              id: "html-tables-practical-1",
              title: "Create a basic table",
              instructions:
                "Create a table with Name and Role headers and one data row.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <tr>\n    <th>Name</th>\n    <th>Role</th>\n  </tr>\n  <tr>\n    <td>Rahul</td>\n    <td>Developer</td>\n  </tr>\n</table>",
              checks: [
                { type: "contains", value: "<table>" },
                { type: "contains", value: "<tr>" },
                { type: "contains", value: "<th>" },
                { type: "contains", value: "<td>" }
              ]
            },
            {
              id: "html-tables-practical-2",
              title: "Create a student table",
              instructions:
                "Create a table with Name, Course, and Score columns and two students.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <tr>\n    <th>Name</th>\n    <th>Course</th>\n    <th>Score</th>\n  </tr>\n  <tr>\n    <td>Rahul</td>\n    <td>HTML</td>\n    <td>90</td>\n  </tr>\n  <tr>\n    <td>Anil</td>\n    <td>CSS</td>\n    <td>85</td>\n  </tr>\n</table>",
              checks: [
                { type: "contains", value: "Name" },
                { type: "contains", value: "Course" },
                { type: "contains", value: "Score" },
                { type: "contains", value: "<td>90</td>" }
              ]
            },
            {
              id: "html-tables-practical-3",
              title: "Add a table caption",
              instructions:
                "Create an employee table with a caption named 'Employee Directory'.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <caption>Employee Directory</caption>\n  <tr>\n    <th>Name</th>\n    <th>Department</th>\n  </tr>\n  <tr>\n    <td>Rahul</td>\n    <td>Engineering</td>\n  </tr>\n</table>",
              checks: [
                { type: "contains", value: "<caption>" },
                { type: "contains", value: "Employee Directory" },
                { type: "contains", value: "<th>" }
              ]
            },
            {
              id: "html-tables-practical-4",
              title: "Use table sections",
              instructions:
                "Create a table containing thead and tbody sections.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <thead>\n    <tr>\n      <th>Product</th>\n      <th>Price</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Laptop</td>\n      <td>₹50000</td>\n    </tr>\n  </tbody>\n</table>",
              checks: [
                { type: "contains", value: "<thead>" },
                { type: "contains", value: "<tbody>" },
                { type: "contains", value: "<th>" },
                { type: "contains", value: "<td>" }
              ]
            },
            {
              id: "html-tables-practical-5",
              title: "Create a product comparison",
              instructions:
                "Create a table comparing two products using Product, Price, and Availability columns.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <caption>Product Comparison</caption>\n  <thead>\n    <tr>\n      <th>Product</th>\n      <th>Price</th>\n      <th>Availability</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Laptop A</td>\n      <td>₹50000</td>\n      <td>Available</td>\n    </tr>\n    <tr>\n      <td>Laptop B</td>\n      <td>₹65000</td>\n      <td>Out of Stock</td>\n    </tr>\n  </tbody>\n</table>",
              checks: [
                { type: "contains", value: "<caption>" },
                { type: "contains", value: "Product" },
                { type: "contains", value: "Price" },
                { type: "contains", value: "Availability" },
                { type: "contains", value: "<tbody>" }
              ]
            },
            {
              id: "html-tables-practical-6",
              title: "Build a sales report",
              instructions:
                "Create a sales table with a caption, header section, three data rows, and a footer containing the total.",
              starterCode:
                "<table>\n\n</table>",
              solution:
                "<table>\n  <caption>Monthly Sales Report</caption>\n  <thead>\n    <tr>\n      <th>Product</th>\n      <th>Units</th>\n      <th>Sales</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Laptop</td>\n      <td>10</td>\n      <td>₹500000</td>\n    </tr>\n    <tr>\n      <td>Monitor</td>\n      <td>8</td>\n      <td>₹160000</td>\n    </tr>\n    <tr>\n      <td>Keyboard</td>\n      <td>20</td>\n      <td>₹40000</td>\n    </tr>\n  </tbody>\n  <tfoot>\n    <tr>\n      <th colspan=\"2\">Total</th>\n      <th>₹700000</th>\n    </tr>\n  </tfoot>\n</table>",
              checks: [
                { type: "contains", value: "<caption>" },
                { type: "contains", value: "<thead>" },
                { type: "contains", value: "<tbody>" },
                { type: "contains", value: "<tfoot>" },
                { type: "contains", value: "Monthly Sales Report" },
                { type: "contains", value: "₹700000" }
              ]
            }
          ],

          quickChecks: [
            {
              question: "Which element creates a table?",
              answer: "The <table> element creates a table."
            },
            {
              question: "Which element creates a table row?",
              answer: "The <tr> element creates a table row."
            },
            {
              question: "What is the difference between th and td?",
              answer: "th represents a header cell; td represents a data cell."
            },
            {
              question: "What is caption used for?",
              answer: "caption provides a title or description for the table."
            },
            {
              question: "When should tables be used?",
              answer:
                "Use tables for genuine row-and-column data, not page layout."
            }
          ]
        }
      ]
    },

    // ============================================================
    // CORE LEVEL — HTML TOPICS 11–20
    // ============================================================

    {
      id: "core",
      name: "Core",
      description:
        "Learn semantic HTML, forms, metadata, entities, resources, and embedded content.",
      topics: [
{
  id: "html-semantic-elements",
  title: "Semantic HTML",
  description:
    "Learn how semantic HTML elements describe the meaning and structure of webpage content.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "Semantic HTML uses elements whose names communicate the purpose of their content. Elements such as header, nav, main, section, article, aside, and footer describe the structure of a webpage more clearly than using generic containers everywhere."
      },
      {
        title: "Why it is used",
        content:
          "Semantic elements make HTML easier to understand, maintain, navigate, and process. They help browsers, search engines, screen readers, and developers understand the different areas of a webpage."
      },
      {
        title: "How it works",
        content:
          "The browser parses semantic elements just like other HTML elements, but their names provide meaningful structural information. Assistive technologies and search engines can use this structure to understand page regions and content relationships."
      },
      {
        title: "Syntax",
        content:
          "<header>Header content</header>\n<nav>Navigation</nav>\n<main>Main content</main>\n<section>Section content</section>\n<article>Article content</article>\n<aside>Related content</aside>\n<footer>Footer content</footer>"
      },
      {
        title: "Syntax explanation",
        content:
          "header represents introductory content, nav represents navigation links, main contains the primary page content, section groups related content, article represents independent content, aside contains related or secondary information, and footer contains closing information."
      },
      {
        title: "Examples",
        content:
          "A news website can use header for its branding, nav for categories, main for the news area, article for individual stories, aside for related articles, and footer for copyright and contact information."
      },
      {
        title: "When / where to use",
        content:
          "Use semantic elements when building websites, blogs, dashboards, portfolios, documentation pages, e-commerce pages, and application interfaces where content has a recognizable structural purpose."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include using div for every part of a page, creating unnecessary sections, placing unrelated content inside semantic elements, and using semantic elements only for styling rather than meaning."
      },
      {
        title: "Real-world usage",
        content:
          "Production websites commonly use semantic HTML as the foundation of accessible and search-friendly layouts before adding CSS and JavaScript."
      }
    ]
  },

  practicals: [
    {
      id: "html-semantic-elements-practical-1",
      title: "Create a page header",
      instructions:
        "Create a header containing the website name.",

      starterCode:
        "<!-- Create the page header -->",

      solution:
        "<header>\n  <h1>DevFolio</h1>\n</header>",

      checks: [
        { type: "contains", value: "<header>" },
        { type: "contains", value: "<h1>DevFolio</h1>" }
      ]
    },

    {
      id: "html-semantic-elements-practical-2",
      title: "Create navigation",
      instructions:
        "Create a navigation area containing Home, About, and Contact links.",

      starterCode:
        "<!-- Create navigation -->",

      solution:
        "<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n  <a href=\"/contact\">Contact</a>\n</nav>",

      checks: [
        { type: "contains", value: "<nav>" },
        { type: "contains", value: 'href="/"'},
        { type: "contains", value: 'href="/about"' },
        { type: "contains", value: 'href="/contact"' }
      ]
    },

    {
      id: "html-semantic-elements-practical-3",
      title: "Create main content",
      instructions:
        "Create a main area containing a heading and paragraph.",

      starterCode:
        "<!-- Create the main content -->",

      solution:
        "<main>\n  <h1>Welcome</h1>\n  <p>Welcome to our website.</p>\n</main>",

      checks: [
        { type: "contains", value: "<main>" },
        { type: "contains", value: "<h1>Welcome</h1>" },
        { type: "contains", value: "<p>Welcome to our website.</p>" }
      ]
    },

    {
      id: "html-semantic-elements-practical-4",
      title: "Create an article",
      instructions:
        "Create an article containing a title and paragraph.",

      starterCode:
        "<!-- Create an article -->",

      solution:
        "<article>\n  <h2>HTML Basics</h2>\n  <p>HTML provides the structure of webpages.</p>\n</article>",

      checks: [
        { type: "contains", value: "<article>" },
        { type: "contains", value: "<h2>HTML Basics</h2>" }
      ]
    },

    {
      id: "html-semantic-elements-practical-5",
      title: "Create a sidebar",
      instructions:
        "Create an aside containing related information.",

      starterCode:
        "<!-- Create sidebar content -->",

      solution:
        "<aside>\n  <h2>Related</h2>\n  <p>Read more HTML tutorials.</p>\n</aside>",

      checks: [
        { type: "contains", value: "<aside>" },
        { type: "contains", value: "<h2>Related</h2>" }
      ]
    },

    {
      id: "html-semantic-elements-practical-6",
      title: "Build a semantic page",
      instructions:
        "Build a complete page using header, nav, main, article, aside, and footer.",

      starterCode:
        "<!-- Build the semantic webpage -->",

      solution:
        "<header>\n  <h1>My Website</h1>\n</header>\n<nav>\n  <a href=\"/\">Home</a>\n  <a href=\"/about\">About</a>\n</nav>\n<main>\n  <article>\n    <h2>Welcome</h2>\n    <p>This is the main article.</p>\n  </article>\n  <aside>\n    <p>Related information</p>\n  </aside>\n</main>\n<footer>\n  <p>Copyright 2026</p>\n</footer>",

      checks: [
        { type: "contains", value: "<header>" },
        { type: "contains", value: "<nav>" },
        { type: "contains", value: "<main>" },
        { type: "contains", value: "<article>" },
        { type: "contains", value: "<aside>" },
        { type: "contains", value: "<footer>" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is semantic HTML?",
      answer:
        "Semantic HTML uses elements that describe the meaning and purpose of content."
    },
    {
      question: "Which element contains the primary page content?",
      answer:
        "The main element represents the primary content of a webpage."
    },
    {
      question: "Which element represents navigation?",
      answer:
        "The nav element represents navigation links."
    },
    {
      question: "What is an article?",
      answer:
        "An article represents independent or self-contained content."
    },
    {
      question: "What is aside used for?",
      answer:
        "Aside contains related or secondary content."
    }
  ]
},

{
  id: "html-div-span",
  title: "Div & Span",
  description:
    "Learn how to use div and span as generic containers for grouping and styling HTML content.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The div and span elements are generic HTML containers. A div is commonly used to group block-level content, while span is commonly used to group a small inline portion of text or other inline content."
      },
      {
        title: "Why it is used",
        content:
          "They are useful when no more meaningful semantic element fits the purpose. Developers commonly use them to create layout containers, styling hooks, component boundaries, and JavaScript targets."
      },
      {
        title: "How it works",
        content:
          "The browser creates elements for div and span without assigning them a special semantic meaning. CSS can then style these elements and JavaScript can select or manipulate them."
      },
      {
        title: "Syntax",
        content:
          "<div>Block content</div>\n<span>Inline content</span>"
      },
      {
        title: "Syntax explanation",
        content:
          "div is a block-level container by default, while span is an inline container by default. Neither element describes the meaning of its content."
      },
      {
        title: "Examples",
        content:
          "A product card can use a div as its outer container. A span can highlight a price, keyword, status, or small portion of a sentence."
      },
      {
        title: "When / where to use",
        content:
          "Use div for generic grouping and layout when semantic elements do not fit. Use span when a small inline portion needs styling or scripting."
      },
      {
        title: "Common mistakes",
        content:
          "Avoid replacing semantic elements with div everywhere. Do not use span for large structural areas and do not create unnecessary nested containers."
      },
      {
        title: "Real-world usage",
        content:
          "Modern frontend applications frequently use div and span as component containers alongside semantic HTML, CSS, and JavaScript."
      }
    ]
  },

  practicals: [
    {
      id: "html-div-span-practical-1",
      title: "Create a div",
      instructions:
        "Create a div containing a heading.",

      starterCode:
        "<!-- Create a div -->",

      solution:
        "<div>\n  <h2>Profile</h2>\n</div>",

      checks: [
        { type: "contains", value: "<div>" },
        { type: "contains", value: "<h2>Profile</h2>" }
      ]
    },

    {
      id: "html-div-span-practical-2",
      title: "Create a span",
      instructions:
        "Use span to highlight the word HTML inside a paragraph.",

      starterCode:
        "<p>I am learning <!-- highlight HTML -->.</p>",

      solution:
        "<p>I am learning <span>HTML</span>.</p>",

      checks: [
        { type: "contains", value: "<span>HTML</span>" }
      ]
    },

    {
      id: "html-div-span-practical-3",
      title: "Create a product card",
      instructions:
        "Create a div containing a product name and price.",

      starterCode:
        "<!-- Create product card -->",

      solution:
        "<div>\n  <h2>Laptop</h2>\n  <p>Price: <span>₹50000</span></p>\n</div>",

      checks: [
        { type: "contains", value: "<div>" },
        { type: "contains", value: "<h2>Laptop</h2>" },
        { type: "contains", value: "<span>₹50000</span>" }
      ]
    },

    {
      id: "html-div-span-practical-4",
      title: "Group profile information",
      instructions:
        "Create a div containing a name, role, and location.",

      starterCode:
        "<!-- Create profile information -->",

      solution:
        "<div>\n  <h2>Rahul</h2>\n  <p>Role: Developer</p>\n  <p>Location: Hyderabad</p>\n</div>",

      checks: [
        { type: "contains", value: "<div>" },
        { type: "contains", value: "Role: Developer" },
        { type: "contains", value: "Location: Hyderabad" }
      ]
    },

    {
      id: "html-div-span-practical-5",
      title: "Use multiple spans",
      instructions:
        "Create a sentence containing separate spans for the product name and price.",

      starterCode:
        "<p>Product information:</p>",

      solution:
        "<p>Product information: <span>Laptop</span> costs <span>₹50000</span>.</p>",

      checks: [
        { type: "contains", value: "<span>Laptop</span>" },
        { type: "contains", value: "<span>₹50000</span>" }
      ]
    },

    {
      id: "html-div-span-practical-6",
      title: "Build a grouped section",
      instructions:
        "Create a div containing a heading, description, and highlighted status.",

      starterCode:
        "<!-- Build the grouped section -->",

      solution:
        "<div>\n  <h2>Application Status</h2>\n  <p>Your application is <span>Approved</span>.</p>\n  <p>Welcome to the program.</p>\n</div>",

      checks: [
        { type: "contains", value: "<div>" },
        { type: "contains", value: "<h2>Application Status</h2>" },
        { type: "contains", value: "<span>Approved</span>" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is div used for?",
      answer:
        "div is a generic block-level container for grouping content."
    },
    {
      question: "What is span used for?",
      answer:
        "span is a generic inline container for small pieces of content."
    },
    {
      question: "Do div and span have semantic meaning?",
      answer:
        "No. They are generic containers without specific semantic meaning."
    },
    {
      question: "When should div be used?",
      answer:
        "Use div when a generic grouping container is needed."
    },
    {
      question: "When should span be used?",
      answer:
        "Use span when grouping a small inline portion of content."
    }
  ]
},

{
  id: "html-forms",
  title: "HTML Forms",
  description:
    "Learn how to create forms that collect user information and submit data.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "HTML forms provide a structure for collecting information from users. A form can contain labels, inputs, buttons, select controls, textareas, and other form elements."
      },
      {
        title: "Why it is used",
        content:
          "Forms are essential for login pages, registration, contact forms, search interfaces, checkout pages, surveys, applications, and many other interactive websites."
      },
      {
        title: "How it works",
        content:
          "The form element groups controls that collect user data. When submitted, the browser can send the form data to a URL specified by the action attribute using the method defined by the form."
      },
      {
        title: "Syntax",
        content:
          "<form action=\"/submit\" method=\"post\">\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\">\n  <button type=\"submit\">Submit</button>\n</form>"
      },
      {
        title: "Syntax explanation",
        content:
          "action specifies where form data is submitted. method determines how the request is sent. label describes a control, input collects data, name identifies submitted data, and button submits the form."
      },
      {
        title: "Examples",
        content:
          "Registration forms can collect names, email addresses, passwords, dates, phone numbers, and preferences. Contact forms can collect a subject and message."
      },
      {
        title: "When / where to use",
        content:
          "Use forms whenever a website needs to collect information or user input."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include missing labels, missing name attributes, incorrect action URLs, using the wrong method, failing to provide required fields, and relying only on client-side validation."
      },
      {
        title: "Real-world usage",
        content:
          "Forms are used throughout web applications for authentication, registration, payments, support requests, search, filtering, surveys, and data entry."
      }
    ]
  },

  practicals: [
    {
      id: "html-forms-practical-1",
      title: "Create a name form",
      instructions:
        "Create a form with a labeled name input.",

      starterCode:
        "<!-- Create the name form -->",

      solution:
        "<form>\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\">\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: 'for="name"' },
        { type: "contains", value: 'id="name"' },
        { type: "contains", value: 'name="name"' }
      ]
    },

    {
      id: "html-forms-practical-2",
      title: "Create an email field",
      instructions:
        "Add a labeled email input to a form.",

      starterCode:
        "<form>\n  <!-- Add email field -->\n</form>",

      solution:
        "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n</form>",

      checks: [
        { type: "contains", value: 'type="email"' },
        { type: "contains", value: 'id="email"' },
        { type: "contains", value: 'name="email"' }
      ]
    },

    {
      id: "html-forms-practical-3",
      title: "Create a password field",
      instructions:
        "Create a labeled password input.",

      starterCode:
        "<!-- Add password field -->",

      solution:
        "<label for=\"password\">Password</label>\n<input id=\"password\" name=\"password\" type=\"password\">",

      checks: [
        { type: "contains", value: 'type="password"' },
        { type: "contains", value: 'id="password"' }
      ]
    },

    {
      id: "html-forms-practical-4",
      title: "Create a contact form",
      instructions:
        "Create a contact form containing name, email, and message fields.",

      starterCode:
        "<!-- Create contact form -->",

      solution:
        "<form>\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\">\n\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n\n  <label for=\"message\">Message</label>\n  <textarea id=\"message\" name=\"message\"></textarea>\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: 'id="name"' },
        { type: "contains", value: 'type="email"' },
        { type: "contains", value: "<textarea" }
      ]
    },

    {
      id: "html-forms-practical-5",
      title: "Add form submission",
      instructions:
        "Create a form that submits to /register using POST.",

      starterCode:
        "<form>\n  <!-- Configure the form -->\n</form>",

      solution:
        "<form action=\"/register\" method=\"post\">\n  <label for=\"username\">Username</label>\n  <input id=\"username\" name=\"username\">\n  <button type=\"submit\">Register</button>\n</form>",

      checks: [
        { type: "contains", value: 'action="/register"' },
        { type: "contains", value: 'method="post"' },
        { type: "contains", value: 'type="submit"' }
      ]
    },

    {
      id: "html-forms-practical-6",
      title: "Build a registration form",
      instructions:
        "Build a registration form with name, email, password, and submit controls.",

      starterCode:
        "<!-- Build registration form -->",

      solution:
        "<form action=\"/register\" method=\"post\">\n  <label for=\"name\">Full Name</label>\n  <input id=\"name\" name=\"name\" type=\"text\">\n\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n\n  <label for=\"password\">Password</label>\n  <input id=\"password\" name=\"password\" type=\"password\">\n\n  <button type=\"submit\">Create Account</button>\n</form>",

      checks: [
        { type: "contains", value: "<form" },
        { type: "contains", value: 'method="post"' },
        { type: "contains", value: 'type="email"' },
        { type: "contains", value: 'type="password"' },
        { type: "contains", value: 'type="submit"' }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is the purpose of a form?",
      answer:
        "A form collects user input and can submit it to a server."
    },
    {
      question: "What does action specify?",
      answer:
        "action specifies the destination URL for submitted form data."
    },
    {
      question: "What does method specify?",
      answer:
        "method specifies how the form data is submitted."
    },
    {
      question: "Why is label important?",
      answer:
        "A label identifies a form control and improves usability and accessibility."
    },
    {
      question: "What does name do on an input?",
      answer:
        "name identifies the form field when its data is submitted."
    }
  ]
},

{
  id: "html-input-types",
  title: "HTML Input Types",
  description:
    "Learn how different input types collect specific kinds of user data.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The input element supports many types for collecting different kinds of data, including text, email, password, number, date, checkbox, radio, file, URL, search, and more."
      },
      {
        title: "Why it is used",
        content:
          "Choosing an appropriate input type improves data collection, validation, mobile keyboard behavior, usability, and accessibility."
      },
      {
        title: "How it works",
        content:
          "The type attribute tells the browser how an input should behave and how it should be presented. Some types provide built-in browser validation and specialized controls."
      },
      {
        title: "Syntax",
        content:
          "<input type=\"text\" name=\"username\">\n<input type=\"email\" name=\"email\">\n<input type=\"number\" name=\"age\">\n<input type=\"date\" name=\"birthDate\">"
      },
      {
        title: "Syntax explanation",
        content:
          "type determines the kind of input control. name identifies the submitted field. Other attributes such as required, min, max, placeholder, and pattern can further define behavior."
      },
      {
        title: "Examples",
        content:
          "A registration form may use text for names, email for email addresses, password for passwords, date for birthdays, checkbox for preferences, radio for one selection, and file for uploads."
      },
      {
        title: "When / where to use",
        content:
          "Choose the most appropriate input type for the data being collected instead of using text inputs for everything."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include using text when a specialized type exists, forgetting labels, using number for values that are not mathematically numeric, and assuming HTML validation replaces server-side validation."
      },
      {
        title: "Real-world usage",
        content:
          "Professional forms use specialized input types for registration, checkout, search, profile editing, booking, surveys, and administrative applications."
      }
    ]
  },

  practicals: [
    {
      id: "html-input-types-practical-1",
      title: "Create text input",
      instructions:
        "Create a username text input.",

      starterCode:
        "<!-- Add username input -->",

      solution:
        "<input type=\"text\" name=\"username\">",

      checks: [
        { type: "contains", value: 'type="text"' },
        { type: "contains", value: 'name="username"' }
      ]
    },

    {
      id: "html-input-types-practical-2",
      title: "Create email input",
      instructions:
        "Create an email input.",

      starterCode:
        "<!-- Add email input -->",

      solution:
        "<input type=\"email\" name=\"email\">",

      checks: [
        { type: "contains", value: 'type="email"' },
        { type: "contains", value: 'name="email"' }
      ]
    },

    {
      id: "html-input-types-practical-3",
      title: "Create number input",
      instructions:
        "Create an age input that accepts numbers.",

      starterCode:
        "<!-- Add age input -->",

      solution:
        "<input type=\"number\" name=\"age\" min=\"1\" max=\"100\">",

      checks: [
        { type: "contains", value: 'type="number"' },
        { type: "contains", value: 'name="age"' },
        { type: "contains", value: 'min="1"' },
        { type: "contains", value: 'max="100"' }
      ]
    },

    {
      id: "html-input-types-practical-4",
      title: "Create date input",
      instructions:
        "Create a date input for a birth date.",

      starterCode:
        "<!-- Add birth date input -->",

      solution:
        "<input type=\"date\" name=\"birthDate\">",

      checks: [
        { type: "contains", value: 'type="date"' },
        { type: "contains", value: 'name="birthDate"' }
      ]
    },

    {
      id: "html-input-types-practical-5",
      title: "Create checkbox",
      instructions:
        "Create a checkbox allowing users to subscribe to updates.",

      starterCode:
        "<!-- Add subscription checkbox -->",

      solution:
        "<label>\n  <input type=\"checkbox\" name=\"subscribe\">\n  Subscribe to updates\n</label>",

      checks: [
        { type: "contains", value: 'type="checkbox"' },
        { type: "contains", value: 'name="subscribe"' }
      ]
    },

    {
      id: "html-input-types-practical-6",
      title: "Build a mixed input form",
      instructions:
        "Create a form using text, email, password, number, date, and checkbox inputs.",

      starterCode:
        "<!-- Build mixed input form -->",

      solution:
        "<form>\n  <label>Username <input type=\"text\" name=\"username\"></label>\n  <label>Email <input type=\"email\" name=\"email\"></label>\n  <label>Password <input type=\"password\" name=\"password\"></label>\n  <label>Age <input type=\"number\" name=\"age\"></label>\n  <label>Birth Date <input type=\"date\" name=\"birthDate\"></label>\n  <label><input type=\"checkbox\" name=\"subscribe\"> Subscribe</label>\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: 'type="text"' },
        { type: "contains", value: 'type="email"' },
        { type: "contains", value: 'type="password"' },
        { type: "contains", value: 'type="number"' },
        { type: "contains", value: 'type="date"' },
        { type: "contains", value: 'type="checkbox"' }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What does the input type attribute control?",
      answer:
        "It determines the kind of input control and its behavior."
    },
    {
      question: "Which input type is suitable for email?",
      answer:
        "Use type=\"email\"."
    },
    {
      question: "Which input type is suitable for passwords?",
      answer:
        "Use type=\"password\"."
    },
    {
      question: "Which type creates a checkbox?",
      answer:
        "Use type=\"checkbox\"."
    },
    {
      question: "Which type creates a date control?",
      answer:
        "Use type=\"date\"."
    }
  ]
},

{
  id: "html-select-textarea",
  title: "Select, Option & Textarea",
  description:
    "Learn how to create dropdown selections and multi-line text fields.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The select element creates a dropdown control. Option elements define choices inside the dropdown. The textarea element creates a multi-line text input for longer messages."
      },
      {
        title: "Why it is used",
        content:
          "These controls allow forms to collect structured choices and longer text efficiently."
      },
      {
        title: "How it works",
        content:
          "A select contains option elements. The selected option becomes the value submitted with the form. Textarea stores user-entered multi-line text."
      },
      {
        title: "Syntax",
        content:
          "<select name=\"role\">\n  <option value=\"developer\">Developer</option>\n  <option value=\"designer\">Designer</option>\n</select>\n\n<textarea name=\"message\"></textarea>"
      },
      {
        title: "Syntax explanation",
        content:
          "select defines the dropdown, option defines each choice, value provides the submitted value, and textarea provides a multi-line editable area."
      },
      {
        title: "Examples",
        content:
          "A job application can use select for experience level and textarea for a cover letter. A contact form can use select for enquiry type and textarea for the message."
      },
      {
        title: "When / where to use",
        content:
          "Use select when users should choose from predefined options. Use textarea when users need to enter longer text."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include forgetting the name attribute, missing option values, creating overly long dropdowns, and using textarea when a short single-line input is more appropriate."
      },
      {
        title: "Real-world usage",
        content:
          "These controls are common in registration, checkout, booking, support, survey, profile, and application forms."
      }
    ]
  },

  practicals: [
    {
      id: "html-select-textarea-practical-1",
      title: "Create a role dropdown",
      instructions:
        "Create a dropdown with Developer and Designer options.",

      starterCode:
        "<!-- Create role dropdown -->",

      solution:
        "<select name=\"role\">\n  <option value=\"developer\">Developer</option>\n  <option value=\"designer\">Designer</option>\n</select>",

      checks: [
        { type: "contains", value: "<select" },
        { type: "contains", value: "<option" },
        { type: "contains", value: "Developer" },
        { type: "contains", value: "Designer" }
      ]
    },

    {
      id: "html-select-textarea-practical-2",
      title: "Create a country selector",
      instructions:
        "Create a country dropdown containing India, USA, and UK.",

      starterCode:
        "<!-- Create country selector -->",

      solution:
        "<select name=\"country\">\n  <option value=\"india\">India</option>\n  <option value=\"usa\">USA</option>\n  <option value=\"uk\">UK</option>\n</select>",

      checks: [
        { type: "contains", value: 'name="country"' },
        { type: "contains", value: "India" },
        { type: "contains", value: "USA" },
        { type: "contains", value: "UK" }
      ]
    },

    {
      id: "html-select-textarea-practical-3",
      title: "Create a message area",
      instructions:
        "Create a textarea for a contact message.",

      starterCode:
        "<!-- Add message field -->",

      solution:
        "<textarea name=\"message\" rows=\"5\" cols=\"40\"></textarea>",

      checks: [
        { type: "contains", value: "<textarea" },
        { type: "contains", value: 'name="message"' },
        { type: "contains", value: 'rows="5"' }
      ]
    },

    {
      id: "html-select-textarea-practical-4",
      title: "Add a selected option",
      instructions:
        "Create a role dropdown where Developer is selected by default.",

      starterCode:
        "<!-- Create selected role -->",

      solution:
        "<select name=\"role\">\n  <option value=\"developer\" selected>Developer</option>\n  <option value=\"designer\">Designer</option>\n</select>",

      checks: [
        { type: "contains", value: "selected" },
        { type: "contains", value: "Developer" },
        { type: "contains", value: "Designer" }
      ]
    },

    {
      id: "html-select-textarea-practical-5",
      title: "Create feedback controls",
      instructions:
        "Create a rating dropdown and feedback textarea.",

      starterCode:
        "<!-- Add feedback controls -->",

      solution:
        "<label for=\"rating\">Rating</label>\n<select id=\"rating\" name=\"rating\">\n  <option value=\"5\">Excellent</option>\n  <option value=\"4\">Good</option>\n  <option value=\"3\">Average</option>\n</select>\n\n<label for=\"feedback\">Feedback</label>\n<textarea id=\"feedback\" name=\"feedback\"></textarea>",

      checks: [
        { type: "contains", value: "<select" },
        { type: "contains", value: "<option" },
        { type: "contains", value: "<textarea" },
        { type: "contains", value: 'name="feedback"' }
      ]
    },

    {
      id: "html-select-textarea-practical-6",
      title: "Build an application form",
      instructions:
        "Build a form with a role dropdown, experience level dropdown, and cover-letter textarea.",

      starterCode:
        "<!-- Build application form -->",

      solution:
        "<form>\n  <label for=\"role\">Role</label>\n  <select id=\"role\" name=\"role\">\n    <option value=\"developer\">Developer</option>\n    <option value=\"designer\">Designer</option>\n  </select>\n\n  <label for=\"experience\">Experience</label>\n  <select id=\"experience\" name=\"experience\">\n    <option value=\"fresher\">Fresher</option>\n    <option value=\"experienced\">Experienced</option>\n  </select>\n\n  <label for=\"coverLetter\">Cover Letter</label>\n  <textarea id=\"coverLetter\" name=\"coverLetter\"></textarea>\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: "<select" },
        { type: "contains", value: "Fresher" },
        { type: "contains", value: "<textarea" },
        { type: "contains", value: "Cover Letter" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What does select create?",
      answer:
        "select creates a dropdown selection control."
    },
    {
      question: "What does option define?",
      answer:
        "option defines an individual choice inside a select."
    },
    {
      question: "What is textarea used for?",
      answer:
        "textarea collects multi-line text."
    },
    {
      question: "What does selected do?",
      answer:
        "selected makes an option selected by default."
    },
    {
      question: "Why should form controls have names?",
      answer:
        "The name identifies the data when the form is submitted."
    }
  ]
},

{
  id: "html-buttons",
  title: "Buttons & Form Actions",
  description:
    "Learn how to create buttons and control their behavior in forms and webpages.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The button element creates an interactive button. Buttons can submit forms, reset forms, or perform custom actions when controlled by JavaScript."
      },
      {
        title: "Why it is used",
        content:
          "Buttons provide clear actions such as submitting information, saving changes, cancelling operations, opening interfaces, and triggering application behavior."
      },
      {
        title: "How it works",
        content:
          "Inside forms, button behavior is determined by its type. submit submits the form, reset restores form controls to their initial values, and button creates a general-purpose button."
      },
      {
        title: "Syntax",
        content:
          "<button type=\"submit\">Submit</button>\n<button type=\"reset\">Reset</button>\n<button type=\"button\">Open</button>"
      },
      {
        title: "Syntax explanation",
        content:
          "The type attribute controls the button's default behavior. Explicitly specifying the type is especially important for buttons placed inside forms."
      },
      {
        title: "Examples",
        content:
          "Login forms use submit buttons. Forms may use reset buttons when appropriate. JavaScript applications commonly use general-purpose buttons for opening dialogs, changing views, or triggering actions."
      },
      {
        title: "When / where to use",
        content:
          "Use buttons whenever users need to perform an action rather than simply navigate to another URL."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include forgetting the button type inside a form, using links as buttons for actions, creating unclear button labels, and relying on visual styling without considering keyboard accessibility."
      },
      {
        title: "Real-world usage",
        content:
          "Buttons are used throughout dashboards, forms, checkout systems, applications, admin panels, and interactive web interfaces."
      }
    ]
  },

  practicals: [
    {
      id: "html-buttons-practical-1",
      title: "Create submit button",
      instructions:
        "Create a button that submits a form.",

      starterCode:
        "<!-- Add submit button -->",

      solution:
        "<button type=\"submit\">Submit</button>",

      checks: [
        { type: "contains", value: 'type="submit"' },
        { type: "contains", value: "Submit" }
      ]
    },

    {
      id: "html-buttons-practical-2",
      title: "Create reset button",
      instructions:
        "Create a reset button.",

      starterCode:
        "<!-- Add reset button -->",

      solution:
        "<button type=\"reset\">Reset</button>",

      checks: [
        { type: "contains", value: 'type="reset"' }
      ]
    },

    {
      id: "html-buttons-practical-3",
      title: "Create action button",
      instructions:
        "Create a general-purpose button labeled Open Menu.",

      starterCode:
        "<!-- Add action button -->",

      solution:
        "<button type=\"button\">Open Menu</button>",

      checks: [
        { type: "contains", value: 'type="button"' },
        { type: "contains", value: "Open Menu" }
      ]
    },

    {
      id: "html-buttons-practical-4",
      title: "Create form actions",
      instructions:
        "Create a form with Submit and Reset buttons.",

      starterCode:
        "<form>\n  <!-- Add buttons -->\n</form>",

      solution:
        "<form>\n  <input type=\"text\" name=\"name\">\n  <button type=\"submit\">Submit</button>\n  <button type=\"reset\">Reset</button>\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: 'type="submit"' },
        { type: "contains", value: 'type="reset"' }
      ]
    },

    {
      id: "html-buttons-practical-5",
      title: "Create save action",
      instructions:
        "Create a button labeled Save Changes with the correct general button type.",

      starterCode:
        "<!-- Add save button -->",

      solution:
        "<button type=\"button\">Save Changes</button>",

      checks: [
        { type: "contains", value: 'type="button"' },
        { type: "contains", value: "Save Changes" }
      ]
    },

    {
      id: "html-buttons-practical-6",
      title: "Build form actions",
      instructions:
        "Build a profile form containing an input and Submit, Reset, and Cancel action buttons.",

      starterCode:
        "<!-- Build profile form -->",

      solution:
        "<form>\n  <label for=\"name\">Name</label>\n  <input id=\"name\" name=\"name\">\n  <button type=\"submit\">Save Profile</button>\n  <button type=\"reset\">Reset</button>\n  <button type=\"button\">Cancel</button>\n</form>",

      checks: [
        { type: "contains", value: "<form>" },
        { type: "contains", value: 'type="submit"' },
        { type: "contains", value: 'type="reset"' },
        { type: "contains", value: 'type="button"' },
        { type: "contains", value: "Save Profile" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What does a submit button do?",
      answer:
        "It submits the form containing the button."
    },
    {
      question: "What does a reset button do?",
      answer:
        "It restores form controls to their initial values."
    },
    {
      question: "What is type=\"button\" used for?",
      answer:
        "It creates a general-purpose button without default form submission."
    },
    {
      question: "Why specify button type inside forms?",
      answer:
        "It prevents unintended default behavior and makes the intended action clear."
    },
    {
      question: "When should a link be used instead of a button?",
      answer:
        "Use a link for navigation and a button for an action."
    }
  ]
},

{
  id: "html-meta",
  title: "HTML Meta Elements",
  description:
    "Learn how meta elements provide information about a webpage to browsers and search engines.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "Meta elements provide metadata about an HTML document. They are placed inside the head element and normally do not appear as visible page content."
      },
      {
        title: "Why it is used",
        content:
          "Metadata helps browsers interpret documents, supports responsive layouts, provides document information, and can influence how pages are represented by search engines and social platforms."
      },
      {
        title: "How it works",
        content:
          "The browser reads meta elements while processing the document head. Attributes such as charset, name, and content define the metadata."
      },
      {
        title: "Syntax",
        content:
          "<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"description\" content=\"Website description\">"
      },
      {
        title: "Syntax explanation",
        content:
          "charset defines the document character encoding. The viewport metadata controls how the page is sized on mobile devices. name identifies a metadata category and content provides its value."
      },
      {
        title: "Examples",
        content:
          "A document can use UTF-8 encoding and a viewport declaration for responsive behavior. A description meta element can provide a concise description of a page."
      },
      {
        title: "When / where to use",
        content:
          "Place appropriate metadata inside the head of production HTML documents."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include missing the charset declaration, omitting the viewport declaration on responsive sites, using inaccurate descriptions, and adding unnecessary metadata."
      },
      {
        title: "Real-world usage",
        content:
          "Production websites commonly include charset, viewport, description, robots-related metadata, and other document metadata depending on their requirements."
      }
    ]
  },

  practicals: [
    {
      id: "html-meta-practical-1",
      title: "Set character encoding",
      instructions:
        "Add UTF-8 character encoding.",

      starterCode:
        "<head>\n  <!-- Add charset -->\n</head>",

      solution:
        "<head>\n  <meta charset=\"UTF-8\">\n</head>",

      checks: [
        { type: "contains", value: 'charset="UTF-8"' }
      ]
    },

    {
      id: "html-meta-practical-2",
      title: "Add viewport metadata",
      instructions:
        "Add the standard responsive viewport declaration.",

      starterCode:
        "<head>\n  <!-- Add viewport -->\n</head>",

      solution:
        "<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n</head>",

      checks: [
        { type: "contains", value: 'name="viewport"' },
        { type: "contains", value: "width=device-width" }
      ]
    },

    {
      id: "html-meta-practical-3",
      title: "Add description",
      instructions:
        "Add a description describing a developer portfolio.",

      starterCode:
        "<head>\n  <!-- Add description -->\n</head>",

      solution:
        "<head>\n  <meta name=\"description\" content=\"Developer portfolio and projects\">\n</head>",

      checks: [
        { type: "contains", value: 'name="description"' },
        { type: "contains", value: "Developer portfolio and projects" }
      ]
    },

    {
      id: "html-meta-practical-4",
      title: "Add multiple metadata elements",
      instructions:
        "Add charset, viewport, and description metadata.",

      starterCode:
        "<head>\n  <!-- Add metadata -->\n</head>",

      solution:
        "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Learning HTML development\">\n</head>",

      checks: [
        { type: "contains", value: 'charset="UTF-8"' },
        { type: "contains", value: 'name="viewport"' },
        { type: "contains", value: 'name="description"' }
      ]
    },

    {
      id: "html-meta-practical-5",
      title: "Add author metadata",
      instructions:
        "Add author metadata identifying the page creator.",

      starterCode:
        "<head>\n  <!-- Add author -->\n</head>",

      solution:
        "<head>\n  <meta name=\"author\" content=\"Rahul Reddy\">\n</head>",

      checks: [
        { type: "contains", value: 'name="author"' },
        { type: "contains", value: 'content="Rahul Reddy"' }
      ]
    },

    {
      id: "html-meta-practical-6",
      title: "Build a production head",
      instructions:
        "Create a head containing charset, viewport, title, and description metadata.",

      starterCode:
        "<head>\n  <!-- Build document metadata -->\n</head>",

      solution:
        "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Developer portfolio website\">\n  <title>Developer Portfolio</title>\n</head>",

      checks: [
        { type: "contains", value: 'charset="UTF-8"' },
        { type: "contains", value: 'name="viewport"' },
        { type: "contains", value: 'name="description"' },
        { type: "contains", value: "<title>Developer Portfolio</title>" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is metadata?",
      answer:
        "Metadata provides information about an HTML document."
    },
    {
      question: "Where are meta elements placed?",
      answer:
        "Meta elements are placed inside the head element."
    },
    {
      question: "Why use UTF-8?",
      answer:
        "UTF-8 supports a wide range of characters and languages."
    },
    {
      question: "What does viewport metadata help with?",
      answer:
        "It helps control page sizing and scaling on mobile devices."
    },
    {
      question: "What does description metadata provide?",
      answer:
        "It provides a concise description of the webpage."
    }
  ]
},

{
  id: "html-head-resources",
  title: "HTML Head & External Resources",
  description:
    "Learn how the HTML head connects documents with stylesheets, icons, scripts, and other resources.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The head contains document information and references to resources required by the page. Common resources include CSS stylesheets, favicons, metadata, and JavaScript files."
      },
      {
        title: "Why it is used",
        content:
          "The head allows the browser to discover important resources and document information before rendering the page."
      },
      {
        title: "How it works",
        content:
          "The browser parses the head and processes elements such as link, meta, title, and script. External resources can then be downloaded and applied or executed according to their configuration."
      },
      {
        title: "Syntax",
        content:
          "<link rel=\"stylesheet\" href=\"styles.css\">\n<link rel=\"icon\" href=\"favicon.ico\">\n<script src=\"app.js\" defer></script>"
      },
      {
        title: "Syntax explanation",
        content:
          "link references external resources. rel describes the relationship of the resource to the document. href provides the resource URL. script loads JavaScript, and defer allows the script to execute after HTML parsing."
      },
      {
        title: "Examples",
        content:
          "A webpage may link styles.css for styling, favicon.ico for its browser icon, and app.js for application behavior."
      },
      {
        title: "When / where to use",
        content:
          "Use the head to define document metadata and connect required external resources."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include incorrect resource paths, missing rel attributes, loading scripts unnecessarily early, and referencing resources that do not exist."
      },
      {
        title: "Real-world usage",
        content:
          "Production websites use the head to load CSS, favicons, metadata, fonts, analytics-related resources, and application scripts."
      }
    ]
  },

  practicals: [
    {
      id: "html-head-resources-practical-1",
      title: "Link a stylesheet",
      instructions:
        "Link styles.css as the document stylesheet.",

      starterCode:
        "<head>\n  <!-- Link CSS -->\n</head>",

      solution:
        "<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>",

      checks: [
        { type: "contains", value: 'rel="stylesheet"' },
        { type: "contains", value: 'href="styles.css"' }
      ]
    },

    {
      id: "html-head-resources-practical-2",
      title: "Add a favicon",
      instructions:
        "Add favicon.ico as the website icon.",

      starterCode:
        "<head>\n  <!-- Add favicon -->\n</head>",

      solution:
        "<head>\n  <link rel=\"icon\" href=\"favicon.ico\">\n</head>",

      checks: [
        { type: "contains", value: 'rel="icon"' },
        { type: "contains", value: 'href="favicon.ico"' }
      ]
    },

    {
      id: "html-head-resources-practical-3",
      title: "Load JavaScript",
      instructions:
        "Load app.js using a deferred script.",

      starterCode:
        "<head>\n  <!-- Load JavaScript -->\n</head>",

      solution:
        "<head>\n  <script src=\"app.js\" defer></script>\n</head>",

      checks: [
        { type: "contains", value: 'src="app.js"' },
        { type: "contains", value: "defer" }
      ]
    },

    {
      id: "html-head-resources-practical-4",
      title: "Connect CSS and JavaScript",
      instructions:
        "Add both a stylesheet and deferred JavaScript file.",

      starterCode:
        "<head>\n  <!-- Add resources -->\n</head>",

      solution:
        "<head>\n  <link rel=\"stylesheet\" href=\"styles.css\">\n  <script src=\"app.js\" defer></script>\n</head>",

      checks: [
        { type: "contains", value: 'href="styles.css"' },
        { type: "contains", value: 'src="app.js"' },
        { type: "contains", value: "defer" }
      ]
    },

    {
      id: "html-head-resources-practical-5",
      title: "Add page title",
      instructions:
        "Add a title named Developer Portfolio.",

      starterCode:
        "<head>\n  <!-- Add title -->\n</head>",

      solution:
        "<head>\n  <title>Developer Portfolio</title>\n</head>",

      checks: [
        { type: "contains", value: "<title>Developer Portfolio</title>" }
      ]
    },

    {
      id: "html-head-resources-practical-6",
      title: "Build a complete head",
      instructions:
        "Create a head containing metadata, title, stylesheet, favicon, and deferred JavaScript.",

      starterCode:
        "<head>\n  <!-- Build the complete head -->\n</head>",

      solution:
        "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Developer Portfolio</title>\n  <link rel=\"icon\" href=\"favicon.ico\">\n  <link rel=\"stylesheet\" href=\"styles.css\">\n  <script src=\"app.js\" defer></script>\n</head>",

      checks: [
        { type: "contains", value: 'charset="UTF-8"' },
        { type: "contains", value: "<title>Developer Portfolio</title>" },
        { type: "contains", value: 'rel="icon"' },
        { type: "contains", value: 'rel="stylesheet"' },
        { type: "contains", value: 'src="app.js"' }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is the purpose of the head?",
      answer:
        "It contains document metadata and references to important resources."
    },
    {
      question: "Which element links CSS?",
      answer:
        "The link element with rel=\"stylesheet\" links an external stylesheet."
    },
    {
      question: "Which element defines the page title?",
      answer:
        "The title element defines the document title."
    },
    {
      question: "What does defer do?",
      answer:
        "It allows a script to execute after HTML parsing is completed."
    },
    {
      question: "What is a favicon?",
      answer:
        "A favicon is a small icon associated with a website or page."
    }
  ]
},

{
  id: "html-entities",
  title: "HTML Entities & Special Characters",
  description:
    "Learn how HTML entities represent reserved characters and special symbols safely in HTML.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "HTML entities are special character representations used when a character has a special meaning in HTML or when a symbol needs to be represented using a character reference."
      },
      {
        title: "Why it is used",
        content:
          "Entities allow developers to display reserved characters such as less-than and greater-than signs and special symbols without confusing the HTML parser."
      },
      {
        title: "How it works",
        content:
          "Character references begin with an ampersand and end with a semicolon. The browser interprets the reference and displays the corresponding character."
      },
      {
        title: "Syntax",
        content:
          "&lt; displays <\n&gt; displays >\n&amp; displays &\n&nbsp; represents a non-breaking space\n&copy; represents ©"
      },
      {
        title: "Syntax explanation",
        content:
          "The entity name is placed between & and ;. Numeric character references can also be used when a named entity is unavailable or when a specific Unicode character is required."
      },
      {
        title: "Examples",
        content:
          "Code examples often need &lt; and &gt; to show HTML tags as text. Copyright notices commonly use &copy;."
      },
      {
        title: "When / where to use",
        content:
          "Use entities when displaying reserved HTML characters, special symbols, or characters that should be represented explicitly."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include forgetting the semicolon, using raw reserved characters in places where they can be interpreted as markup, and using unnecessary entities for ordinary text."
      },
      {
        title: "Real-world usage",
        content:
          "Documentation sites, code examples, legal notices, mathematical content, and internationalized interfaces commonly use character references."
      }
    ]
  },

  practicals: [
    {
      id: "html-entities-practical-1",
      title: "Display less-than symbol",
      instructions:
        "Display the less-than symbol as text.",

      starterCode:
        "<p>5 <!-- add less-than --> 10</p>",

      solution:
        "<p>5 &lt; 10</p>",

      checks: [
        { type: "contains", value: "&lt;" }
      ]
    },

    {
      id: "html-entities-practical-2",
      title: "Display greater-than symbol",
      instructions:
        "Display the greater-than symbol as text.",

      starterCode:
        "<p>10 <!-- add greater-than --> 5</p>",

      solution:
        "<p>10 &gt; 5</p>",

      checks: [
        { type: "contains", value: "&gt;" }
      ]
    },

    {
      id: "html-entities-practical-3",
      title: "Display ampersand",
      instructions:
        "Display an ampersand between two words.",

      starterCode:
        "<p>HTML <!-- add ampersand --> CSS</p>",

      solution:
        "<p>HTML &amp; CSS</p>",

      checks: [
        { type: "contains", value: "&amp;" }
      ]
    },

    {
      id: "html-entities-practical-4",
      title: "Create copyright text",
      instructions:
        "Create a copyright notice using the copyright entity.",

      starterCode:
        "<footer><!-- Add copyright --> 2026 DevFolio</footer>",

      solution:
        "<footer>&copy; 2026 DevFolio</footer>",

      checks: [
        { type: "contains", value: "&copy;" },
        { type: "contains", value: "2026 DevFolio" }
      ]
    },

    {
      id: "html-entities-practical-5",
      title: "Display HTML code",
      instructions:
        "Display the HTML paragraph tag as visible text.",

      starterCode:
        "<pre><!-- Display the tag as text -->\n</pre>",

      solution:
        "<pre>&lt;p&gt;Hello World&lt;/p&gt;\n</pre>",

      checks: [
        { type: "contains", value: "&lt;p&gt;" },
        { type: "contains", value: "&lt;/p&gt;" }
      ]
    },

    {
      id: "html-entities-practical-6",
      title: "Build a code example",
      instructions:
        "Create a code example that displays an HTML heading tag as text.",

      starterCode:
        "<section>\n  <h2>HTML Example</h2>\n  <pre><!-- Add escaped HTML -->\n  </pre>\n</section>",

      solution:
        "<section>\n  <h2>HTML Example</h2>\n  <pre>&lt;h1&gt;Welcome&lt;/h1&gt;</pre>\n</section>",

      checks: [
        { type: "contains", value: "<pre>" },
        { type: "contains", value: "&lt;h1&gt;" },
        { type: "contains", value: "&lt;/h1&gt;" }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What is an HTML entity?",
      answer:
        "It is a character reference used to represent special or reserved characters."
    },
    {
      question: "How do you display < as text?",
      answer:
        "Use &lt;."
    },
    {
      question: "How do you display > as text?",
      answer:
        "Use &gt;."
    },
    {
      question: "How do you display an ampersand?",
      answer:
        "Use &amp;."
    },
    {
      question: "Which entity represents copyright?",
      answer:
        "Use &copy;."
    }
  ]
},

{
  id: "html-iframe",
  title: "HTML Iframes",
  description:
    "Learn how to embed another webpage or external document inside an HTML page using iframe.",

  lesson: {
    sections: [
      {
        title: "Explanation",
        content:
          "The iframe element embeds another browsing context inside the current webpage. It can display external pages, maps, videos, documents, or other supported content."
      },
      {
        title: "Why it is used",
        content:
          "Iframes are useful when a website needs to display content provided by another service without directly rebuilding that content inside the current page."
      },
      {
        title: "How it works",
        content:
          "The src attribute specifies the resource to embed. The browser creates a separate browsing context within the iframe. Width and height can control its dimensions."
      },
      {
        title: "Syntax",
        content:
          "<iframe src=\"https://example.com\" title=\"Example website\"></iframe>"
      },
      {
        title: "Syntax explanation",
        content:
          "src specifies the embedded resource. title provides an accessible description. width and height can define dimensions. Other attributes such as loading and sandbox can control behavior."
      },
      {
        title: "Examples",
        content:
          "Websites can embed maps, video players, documents, and approved external content using iframes."
      },
      {
        title: "When / where to use",
        content:
          "Use iframes when embedding external or separately hosted content is appropriate and permitted."
      },
      {
        title: "Common mistakes",
        content:
          "Common mistakes include embedding untrusted content, missing a useful title, relying on fixed dimensions without responsive considerations, and assuming every external website can be embedded."
      },
      {
        title: "Real-world usage",
        content:
          "Common production uses include maps, video players, payment-related integrations, documentation previews, and embedded third-party tools."
      }
    ]
  },

  practicals: [
    {
      id: "html-iframe-practical-1",
      title: "Embed a webpage",
      instructions:
        "Create an iframe pointing to https://example.com.",

      starterCode:
        "<!-- Add iframe -->",

      solution:
        "<iframe src=\"https://example.com\" title=\"Example website\"></iframe>",

      checks: [
        { type: "contains", value: "<iframe" },
        { type: "contains", value: "https://example.com" },
        { type: "contains", value: 'title="Example website"' }
      ]
    },

    {
      id: "html-iframe-practical-2",
      title: "Set iframe dimensions",
      instructions:
        "Create an iframe that is 600 pixels wide and 400 pixels high.",

      starterCode:
        "<!-- Add sized iframe -->",

      solution:
        "<iframe src=\"https://example.com\" title=\"Example\" width=\"600\" height=\"400\"></iframe>",

      checks: [
        { type: "contains", value: 'width="600"' },
        { type: "contains", value: 'height="400"' }
      ]
    },

    {
      id: "html-iframe-practical-3",
      title: "Add iframe title",
      instructions:
        "Embed an external resource with an accessible title.",

      starterCode:
        "<iframe src=\"https://example.com\"></iframe>",

      solution:
        "<iframe src=\"https://example.com\" title=\"Embedded external content\"></iframe>",

      checks: [
        { type: "contains", value: 'title="Embedded external content"' }
      ]
    },

    {
      id: "html-iframe-practical-4",
      title: "Lazy-load iframe",
      instructions:
        "Create an iframe using lazy loading.",

      starterCode:
        "<!-- Add lazy iframe -->",

      solution:
        "<iframe src=\"https://example.com\" title=\"Example\" loading=\"lazy\"></iframe>",

      checks: [
        { type: "contains", value: 'loading="lazy"' },
        { type: "contains", value: "<iframe" }
      ]
    },

    {
      id: "html-iframe-practical-5",
      title: "Create a map area",
      instructions:
        "Create an iframe container for an embedded map resource.",

      starterCode:
        "<section>\n  <h2>Our Location</h2>\n  <!-- Embed map here -->\n</section>",

      solution:
        "<section>\n  <h2>Our Location</h2>\n  <iframe src=\"https://maps.example.com\" title=\"Company location map\" width=\"600\" height=\"400\"></iframe>\n</section>",

      checks: [
        { type: "contains", value: "<section>" },
        { type: "contains", value: "<iframe" },
        { type: "contains", value: "Company location map" }
      ]
    },

    {
      id: "html-iframe-practical-6",
      title: "Build an embedded content section",
      instructions:
        "Build a section containing a heading and a responsive-style iframe with a title and lazy loading.",

      starterCode:
        "<section>\n  <h2>External Content</h2>\n  <!-- Add iframe -->\n</section>",

      solution:
        "<section>\n  <h2>External Content</h2>\n  <iframe\n    src=\"https://example.com\"\n    title=\"External website preview\"\n    width=\"100%\"\n    height=\"400\"\n    loading=\"lazy\">\n  </iframe>\n</section>",

      checks: [
        { type: "contains", value: "<section>" },
        { type: "contains", value: "<iframe" },
        { type: "contains", value: 'title="External website preview"' },
        { type: "contains", value: 'loading="lazy"' }
      ]
    }
  ],

  quickChecks: [
    {
      question: "What does iframe do?",
      answer:
        "iframe embeds another browsing context inside a webpage."
    },
    {
      question: "What does src specify?",
      answer:
        "src specifies the resource loaded inside the iframe."
    },
    {
      question: "Why should an iframe have a title?",
      answer:
        "The title describes the embedded content for accessibility."
    },
    {
      question: "Can every website be embedded?",
      answer:
        "No. External sites can restrict embedding through security policies."
    },
    {
      question: "What does loading=\"lazy\" do?",
      answer:
        "It allows the iframe to be loaded later when appropriate."
    }
  ]
}
      ]
    }
  ]
};

export default html;
