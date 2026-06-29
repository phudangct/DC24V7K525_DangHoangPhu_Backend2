const { ObjectId } = require("mongodb");

class UserService {
  constructor(client) {
    this.User = client.db().collection("users");
  }

  extractUserData(payload) {
    const user = {
      fullname: payload.fullname,
      username: payload.username,
      password: payload.password,
    };

    Object.keys(user).forEach(
      (key) => user[key] === undefined && delete user[key],
    );

    return user;
  }

  async register(payload) {
    const user = this.extractUserData(payload);

    const exist = await this.User.findOne({
      username: user.username,
    });

    if (exist) {
      return null;
    }

    const result = await this.User.insertOne(user);

    return result;
  }

  async login(username, password) {
    const user = await this.User.findOne({
      username: username,

      password: password,
    });

    if (!user) {
      return null;
    }

    return user;
  }
}

module.exports = UserService;
