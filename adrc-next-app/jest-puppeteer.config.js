module.exports = {
    launch: { 
      headless: false, 
      slowMo: 20,
      defaultViewport: {
        width: 1820,
        height: 1080
      },
      ignoreDefaultArgs: ["--disable-extensions"],
      args: [
        '--no-sandbox', 
        '--disable-setuid-sandbox',
        '--ignore-certificate-errors',
        '--start-fullscreen'
      ],
    },
  }