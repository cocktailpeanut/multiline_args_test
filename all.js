module.exports = {
  run: [{
    method: "shell.run",
    params: {
      path: "app",
      message: [
        "node test_arg.js string-whole [[args.payload]]",
        "node test_arg.js string-embedded --payload=[[args.payload]]",
        {
          _: ["node", "test_arg.js", "structured-whole", "[[args.payload]]"]
        },
        {
          _: ["node", "test_arg.js", "structured-embedded", "--payload=[[args.payload]]"]
        }
      ]
    }
  }]
}
