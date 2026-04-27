module.exports = {
  run: [{
    method: "shell.run",
    params: {
      path: "app",
      message: {
        _: ["node", "test_arg.js", "structured-embedded", "--payload=[[args.payload]]"]
      }
    }
  }]
}
