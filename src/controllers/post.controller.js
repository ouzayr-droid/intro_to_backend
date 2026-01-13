import { Post } from "../models/post.model.js";

// Create a post
const createPost = async (req, res) => {
    try {
        const {name, description, age} = req.body;

        if(!name || !description || !age)
        {
            return res.status(400).json({
                message: "Tous les champs sont requis !"
            })
        }

        const post = await Post.create({name, description, age});

        res.status(201).json({
            message: "Votre post a bien été publié !",
            post
        })
    } catch (error) {
        res.status(500).json({
            message: "Erreur interne au serveur. Veuillez réessayer !",
            erreur: error
        })
    }
}

const getPosts = async (req, res) =>
{
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Une erreur s'est produite: "+error
        })
    }

}

const updatePost = async (req, res)=>
{
    try {
        // validation basique pour vérifier si le poste existe

        // {name: x, description:y, age: z} -> [name, description, age]
        if(Object.keys(req.body).length === 0)
        {
            return res.status(400).json({
                message: "Aucune donnée fourni pour la mise à jour."
            })
        }

        const post = await Post.findByIdAndUpdate(req.params.id, req.body, {new: true});

        if(!post) return res.status(404).json({
            message: "Post not found"
        });

        res.status(200).json({
            message: "POst modifié avec succès !"
        })
    } catch (error) {
        res.status(500).json({
            message: "Une erreur s'est produite: "+error
        })
    }
}

const deletePost = async (req, res)=>
{
    try {
        const deleted = await Post.findByIdAndDelete(req.params.id);

        if(!deleted) return res.status(404).json({
            message: "Post not found"
        });

        res.status(200).json({
            message: "Post successfulty deleted"
        })
    } catch (error) {
         res.status(500).json({
            message: "Post non trouvé: "+error
        })
    }
}
export {createPost, getPosts, updatePost, deletePost};