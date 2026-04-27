module.exports = {
  run: [{
    method: "shell.run",
    params: {
      path: "app",
      message: {
        _: ["node", "test_arg.js", "structured-whole", "[[args.payload]]"]
      }
    }
  }]
}
