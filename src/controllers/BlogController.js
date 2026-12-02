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

            if (!post) {
                return res.status(404).json("Такого поста не существует!");
            }

            res.status(200).json(post);
        } catch (err) {
            res.status(400).json("Ошибка при получении поста: " + err.message);
        }
    }

    async Create(req, res) {
        try {
            const { title, content, tags } = req.body;
            let cover = req.body.cover || "";

            if (req.files && req.files.cover) {
                cover = await fileService.saveFile(req.files.cover);
            }

            const parsedTags = typeof tags === "string"
                ? tags.split(",").map(tag => tag.trim()).filter(Boolean)
                : tags;

            const post = await Blog.create({
                title,
                content,
                cover,
                tags: parsedTags || []
            });

            res.status(200).json(post);
        } catch (err) {
            res.status(400).json("Ошибка при создании поста: " + err.message);
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { title, content, tags } = req.body;

            const updateData = {};
            if (title !== undefined) updateData.title = title;
            if (content !== undefined) updateData.content = content;
            if (req.body.cover !== undefined) updateData.cover = req.body.cover;

            if (req.files && req.files.cover) {
                updateData.cover = await fileService.saveFile(req.files.cover);
            }

            if (tags !== undefined) {
                updateData.tags = typeof tags === "string"
                    ? tags.split(",").map(tag => tag.trim()).filter(Boolean)
                    : tags;
            }

            const updatedPost = await Blog.findByIdAndUpdate(id, updateData, { new: true });

            if (!updatedPost) {
                return res.status(404).json("Такого поста не существует!");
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
                return res.status(404).json("Такого поста не существует!");
            }

            res.status(200).json("Пост успешно удалён!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении поста: " + err.message);
        }
    }
}

export default new BlogController();
