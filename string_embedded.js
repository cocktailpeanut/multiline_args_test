module.exports = {
  run: [{
    method: "shell.run",
    params: {
      path: "app",
      message: "node test_arg.js string-embedded --payload=[[args.payload]]"
    }
  }]
}
