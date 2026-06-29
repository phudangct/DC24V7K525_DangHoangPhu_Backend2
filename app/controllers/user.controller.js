const UserService = require("../services/user.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

// đăng ký

exports.register = async (req, res, next) => {
  if (!req.body.username || !req.body.password || !req.body.fullname) {
    return next(
      new ApiError(400, "Fullname username password không được trống"),
    );
  }

  try {
    const userService = new UserService(MongoDB.client);

    const user = await userService.register(req.body);

    if (!user) {
      return next(new ApiError(400, "Username đã tồn tại"));
    }

    res.send({
      message: "Register success",
    });
  } catch (error) {
    return next(new ApiError(500, "Register error"));
  }
};

// đăng nhập

exports.login = async (req, res, next) => {
  try {
    const userService = new UserService(MongoDB.client);

    const user = await userService.login(req.body.username, req.body.password);

    if (!user) {
      return next(new ApiError(401, "Sai username hoặc password"));
    }

    res.send({
      message: "Login success",

      user: {
        id: user._id,
        fullname: user.fullname,
        username: user.username,
      },
    });
  } catch (error) {
    return next(new ApiError(500, "Login error"));
  }
};
