const { User } = require("../models");

(async () => {
  try {
    const user = await User.findOne({
      where: { email: "admin@test.com" }
    });

    if (!user) {
      console.log("Usuario no encontrado");
      return;
    }

    user.role = "ADMIN";
    await user.save();

    console.log("Rol actualizado correctamente");
  } catch (error) {
    console.error(error);
  }
})();
