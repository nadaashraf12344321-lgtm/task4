function sendVerificationEmail(email) {
  return new Promise((resolve) => {
    console.log("Sending verification email...");
    setTimeout(() => {
      console.log("Email sent successfully");
      resolve();
    }, 2000);
  });
}

async function registerUser(name, email) {
  try {
    if (!name || !email) {
      throw "Name or email is missing";
    }

    await sendVerificationEmail(email);
    console.log("User registered successfully");
  } catch (error) {
    console.log(error);
  }
}

registerUser("Nada", "nada@gmail.com");