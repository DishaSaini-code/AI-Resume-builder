import imageKit from "../configs/imageKit.js";
import fs from "fs";
import Resume from "../models/resume.js"

//constroller fro creating a new resume

export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const {title} = req.body;

        // create new resume
        const newResume = await Resume.create({userId , title});
        return res.status(201).json({message: 'Resume created successfully', resume: newResume});
    }catch (error) {
        return res.status(400).json({message: error.message });
    }
}

// constoller for deleting a resume
// DELETE /api/resumes/delete
 export const deleteResume = async (req, res) => {
     try {
        const userId = req.userId;
        const {resumeId} = req.params;

        // delete resume
        await Resume.findOneAndDelete({userId, _id: resumeId});
         // return success message
        return res.status(200).json({message: 'Resume deleted successfully'});
         
    }catch (error) {
        return res.status(400).json({message: error.message });
    }
  };

  // get user resume by id 
  // GET /api/resumes/get
   export const getResumeById = async (req, res) => {
     try {
        const userId = req.userId;
        const {resumeId} = req.params;

        // create new resume
        const resume = await Resume.findOne({userId, _id: resumeId});

        if(!resume) {
            return res.status(404).json({message: 'Resume not found'});
        }
        resume.__v = undefined;
        resume.createdAt = undefined;
        resume.updatedAt = undefined;
        return res.status(200).json({resume});
    }catch (error) {
        return res.status(400).json({message: error.message });
    }
   }

   // get resume by Id publicly
   //GET: /api/resumes/public
    export const getPublicResumeById = async (req, res) => {
    try {
        const {resumeId} = req.params;
        const resume = await Resume.findOne({public : true , _id: resumeId});
        if(!resume){
            return res.status(404).json({message: 'Resume not found'});
        }
       
        return res.status(200).json({resume});

    }catch (error) {
        return res.status(400).json({message: error.message });
    }
}
    //controller for updating a resume
    //PUT /api/resumes/update
    export const updateResume = async (req, res) => {
        try {
            const userId = req.userId;// using middleware to get userId from token
            const {resumeId, resumeData, removeBackground} = req.body;

            const image = req.file; 

            // CHANGED: handles both a JSON object (title edit) and a string (image upload)
            let resumeDataCopy = typeof resumeData === 'string' ? JSON.parse(resumeData) : structuredClone(resumeData);
            if(image){
                const imageBufferData = fs.createReadStream(image.path)
                const response = await imageKit.files.upload({
               file: imageBufferData,
               fileName: 'resume.jpg',
               folder :"user-resume",
               transformation:{
                pre: "w-300, h-300, fo-face, z-0.75" + 
                (removeBackground? ',e-bgremove': '')
               }
            });

            resumeDataCopy.personal_info.image = response.url
            }



          // CHANGED: findOneAndUpdate accepts a filter object, findByIdAndUpdate does not
          const resume =  await Resume.findOneAndUpdate({_id: resumeId, userId}, resumeDataCopy, {new: true});
          
          return res.status(200).json({message: 'Resume updated successfully', resume});
     
        }catch (error) {
            return res.status(400).json({message: error.message });
        }
    }