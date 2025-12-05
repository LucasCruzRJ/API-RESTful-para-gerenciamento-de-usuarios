import User from "../models/User.js";
import crypto from "node:crypto";

function validaEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const createUser = async (req, res) => {
  try {
    const userToCreate = {
      id: crypto.randomUUID(),
      name: req.body.name,
      age: req.body.age,
      email: req.body.email,
    };

    if (!userToCreate.name) {
      return res.status(400).json({ message: "O nome é obrigatório!" });
    }

    if (!userToCreate.age) {
      return res.status(400).json({ message: "A idade é obrigatória!" });
    }

    if (!userToCreate.email) {
      return res.status(400).json({ message: "O email é obrigatório!" });
    }

    if (!Number.isInteger(userToCreate.age)) {
      return res
        .status(400)
        .json({ message: "Insira um valor numérico pra idade" });
    } else if (validaEmail(userToCreate.email) === false) {
      return res.status(400).json({ message: "Insira um email válido" });
    }
    {
    }
    const user = await User.create(userToCreate);

    return res.status(201).json({ message: "Usuario cadastrado!", user: user });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ message: "Este email ja está em uso" });
    }
    return res.status(500).json(err);
  }
};

export const getAllUser = async (req, res) => {
  try {
    const users = await User.findAll();
    if (users.length === 0) {
      return res.status(204).json({ message: "Nao há usuários cadastrados!" });
    }
    return res
      .status(200)
      .json({ message: "Lista de usuarios:", users: users });
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const getUser = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "Id não encontrado!" });
    }
    return res
      .status(200)
      .json({ message: "Informações do usuário:", user: user });
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const updateUser = async (req, res) => {
  const id = req.params.id;
  try {
    const usuario = await User.findByPk(id);
    if (!usuario) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    if (
      req.body.name === usuario.name ||
      parseInt(req.body.age) === usuario.age ||
      req.body.email === usuario.email
    ) {
      return res
        .status(400)
        .json({ message: "O valor inserido é igual ao valor atual" });
    }

    if (validaEmail(req.body.email) === false) {
      return res.status(400).json({ message: "Insira um email válido" });
    }

    const user = await User.update(req.body, {
      where: { id: req.params.id },
    });

    return res.status(200).json({ message: "usuario atualizado!" });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res
        .status(400)
        .json({ message: "O Email escolhidojá está em uso" });
    }
    return res.status(500).json(err);
  }
};

export const deleteUser = async (req, res) => {
  const id = req.params.id;
  try {
    const user = await User.destroy({
      where: { id: id },
    });
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
    return res.status(200).json({ message: `Usuário deletado com sucesso` });
  } catch (err) {
    return res.status(500).json(err);
  }
};
