import {User} from "../models/users.model.js"

const regsiterUser = async (req, res) => {
    try {
        const { username, email, password } = res.body;

        // validation basique

        if (!username || !email || !password)
        {
            return res.status(400).json({message: "Veuillez remplir tous les champs"});
        }

        // check si l'utilisateur existe réellement
        const existing = await User.findOne({email: email});
        if(existing)
        {
            return res.status(400).json({message: "Cet utilisateur existe déjà dans notre base de données."});
        }

        // création de l'utilisateur en question
        const user = await User.create({
            username, 
            email: email.toLowerCase(), 
            password, 
            loggedIn: false
        })

        res.status(201).json({
            message: "Utilisateur enregistré !",
            user: {id: user._id, email: user.email, username: user.username}
        })
    } catch (error) {
        res.status(500).json({message: "Internal Error", error: error.essage})
    }
}

const loginUser = async (req, res) =>{
    try {
        // check if the user existe
        const {email, password} = req.body;
        const user = await User.findOne({
            email: email.toLowerCase
        })

        if(!user)
        {
            return res.status(400).json({
                message: "User not found !"
            })
        }

        // si user existe comparaison de mot de passe
        const isMatch = await user.comparePassword(password);
        if (!isMatch)
        {
            return res.status(400).json({
                message: "Nom d'utilisateur ou mot de passe incorrect !"
            })
        }

        res.status(200).json({
            message: "Authentification réussie !",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Une erreur est survenue veuillez réessayer !"
        })
    }
}

const logOutUser = async (req, res) => {
    try {
        const {email} = req.body;

        const user = await User.findOne({email});

        if (!user) return res.status(404).json({
            message: "Utilisateur non trouvé !"
        });

        res.status(200).json({
            message: "Déconnexion réussie"
        })
    } catch (error) {
        res.status(500).json({
            message: "Erreur Interne: "+error
        });
    }
}

export {regsiterUser, loginUser, logOutUser};