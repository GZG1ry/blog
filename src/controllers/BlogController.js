import Blog from "../models/Blog.js";
import fileService from "../services/fileService.js";

class BlogController {
    async GetAll(req, res) {
        try {
            const posts = await Blog.find();
            res.status(200).json(posts);
        } catch (err) {
            res.status(400).json("Ошибка при получении постов: " + err.message);
        }
    }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const post = await Blog.findById(id);
            res.status(200).json(post);
        } catch (err) {
            res.status(400).json("Ошибка при получении поста: " + err.message);
        }
    }

    async Create(req, res) {
        try {
            let images = [];

            if (req.files && req.files.images) {
                let files;

                if (Array.isArray(req.files.images)) {
                    files = req.files.images;
                } else {
                    files = [req.files.images];
                }

                for (const file of files) {
                    const filePath = await fileService.saveFile(file);
                    images.push(filePath);
                }
            }

            const { title, content, cover, tags } = req.body;
            const post = await Blog.create({ title, content, cover, tags, images: images });

            res.status(200).json(post);
        } catch (err) {
            res.status(400).json("Ошибка при создании поста: " + err.message);
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { title, content, cover, tags } = req.body;
            const updateData = { title, content, cover, tags };

            if (req.files && req.files.images) {
                let images = [];
                let files;

                if (Array.isArray(req.files.images)) {
                    files = req.files.images;
                } else {
                    files = [req.files.images];
                }

                for (const file of files) {
                    const filePath = await fileService.saveFile(file);
                    images.push(filePath);
                }
                updateData.images = images;
            }

            const updatedPost = await Blog.findByIdAndUpdate(id, updateData, { new: true });

            if (!updatedPost) {
                res.status(404).json("Такого поста не существует!");
            }

            res.status(200).json(updatedPost);
        } catch (err) {
            res.status(400).json("Ошибка при обновлении поста: " + err.message);
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const deletedPost = await Blog.findByIdAndDelete(id);

            if (!deletedPost) {
                res.status(404).json("Такого поста не существует!");
            }

            res.status(200).json("Пост успешно удалён!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении поста: " + err.message);
        }
    }
}

export default new BlogController();
