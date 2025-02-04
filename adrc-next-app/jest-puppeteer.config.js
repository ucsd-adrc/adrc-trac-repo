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
        // '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        // '--lang=en-US,en;q=0.9',
        '--ignore-certificate-errors',
        '--start-fullscreen'
      ],
      // args: ['--start-fullscreen'] 
      
    },
    //executablePath: 'xvfb-run', 
  }