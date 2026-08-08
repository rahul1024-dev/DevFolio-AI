  function Editor({ section }) {

  return (

    <div className="studio-editor">

      <h2>
        {section.charAt(0).toUpperCase() + section.slice(1)}
      </h2>

      <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
        {section} editor coming next 🚀
      </p>

    </div>

  );

}

export default Editor;