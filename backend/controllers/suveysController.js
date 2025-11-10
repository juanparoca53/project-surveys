import FORM from '../model/FORM.js'

export const createSuveys = async (req, res) => {
    try {
        let data = new FORM({
            id: req.body.id,
            question: req.body.question,
            options: req.body.options,

        })

        data
        .save()
        .then( response => res.json(response))
        .catch((error) => res.status(500).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}

export const editSuveys = async (req, res) => {
    try {
        let data = new FORM({
            id: req.body.id,
            question: req.body.question,
            options: req.body.options,

        })

        data
        FORM.findOneAndUpdate(
            {
              id: req.body.id
            },
            {
              question: req.body.question,
              options: req.body.options
            },
            {new: true}
        )
        .then( response => res.json(response))
        .catch((error) => res.status(500).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}

export const getByIdSuveys = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(req.params.id);
        FORM.findOne({ id})
        .then( response => {
            response ? res.json(response) : res.status(400).json({message: "Id Not Found"});
        })
        .catch((error) => res.status(500).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}

export const getAllSuveys = async (req, res) => {
    try {
        FORM.find()
        .then( response => { res.json(response)})
        .catch((error) => res.status(500).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}

export const delateSuveys = async (req, res) => {
    try {
        const id = req.body.id;
        FORM.findOneAndDelete({_id: id})
        .then( response => {
            response ? res.json(response) : res.status(400).json({message: "Id Not Found"});
        })
        .catch((error) => res.status(400).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}

export const voteSuveys = async (req, res) => {
    try {
          const {suveryId, optionId} = req.body;
          FORM.updateOne(
            {
                id: suveryId,
                'options.id': optionId,
            },
            { $inc:{'options.$.summary': 1} }
          )
        .then( response => {
            response.modifiedCount > 0 ? 
            res.json(response) :
            res.status(400).json({message: 'Question OR Option NOT found'})
        })
        .catch((error) => res.status(500).json(error))

    } catch (error) {
        res.status(500).json(error)
    }
}