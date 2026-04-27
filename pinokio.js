const PAYLOAD = [
  "hello from Pinokio [[ ]]",
  "spaces, tabs, and multiple words",
  "quotes \"double\" and 'single'",
  "backticks `code` and dollar $HOME",
  "cmd chars %PATH% !BANG! ^caret^ & | < > ( )",
  "done"
].join("\n")

module.exports = {
  version: "7.0",
  title: "Multiline Args",
  description: "Cross-platform shell.run tests for [[ ]] multiline argument passing.",
  menu: async (kernel, info) => {
    const params = { payload: PAYLOAD }
    const running = {
      all: info.running("all.js"),
      stringWhole: info.running("string_whole.js"),
      stringEmbedded: info.running("string_embedded.js"),
      structuredWhole: info.running("structured_whole.js"),
      structuredEmbedded: info.running("structured_embedded.js")
    }

    if (Object.values(running).some(Boolean)) {
      return [{
        default: true,
        icon: "fa-solid fa-terminal",
        text: "Open running test",
        href: running.all ? "all.js"
          : running.stringWhole ? "string_whole.js"
          : running.stringEmbedded ? "string_embedded.js"
          : running.structuredWhole ? "structured_whole.js"
          : "structured_embedded.js"
      }]
    }

    return [{
      default: true,
      icon: "fa-solid fa-vial",
      text: "Run all tests",
      href: "all.js",
      params
    }, {
      icon: "fa-solid fa-quote-left",
      text: "String / whole arg",
      href: "string_whole.js",
      params
    }, {
      icon: "fa-solid fa-link",
      text: "String / embedded arg",
      href: "string_embedded.js",
      params
    }, {
      icon: "fa-solid fa-list",
      text: "Structured / whole arg",
      href: "structured_whole.js",
      params
    }, {
      icon: "fa-solid fa-code",
      text: "Structured / embedded arg",
      href: "structured_embedded.js",
      params
    }]
  }
}
