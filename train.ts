function delayHelloWorld(message) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(message);
      }, 3000); // 3 soniya
    });
  }
  
  
  delayHelloWorld("Hello World!").then((result) => {
    console.log(result); 
  });