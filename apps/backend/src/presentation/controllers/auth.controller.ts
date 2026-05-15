import { Request, Response } from 'express';
import { AuthService } from '../../application/services/auth.service';
import { RegisterDTO, LoginDTO } from '../../application/dtos/auth.dto';

const authService = new AuthService();

export const register = async (req: Request, res: Response) => {
  try {
    const data = RegisterDTO.parse(req.body);
    const user = await authService.register(data);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = LoginDTO.parse(req.body);
    const result = await authService.login(data);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
};
