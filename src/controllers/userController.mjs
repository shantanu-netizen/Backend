import userModels from "../models/userModels.mjs";
const createUser = async (req, res) => {
    let data = req.body;
    let user = await userModels.create(data);
    res.send({ message: "OK", data: user });
}
export { createUser };