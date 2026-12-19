import { Responses } from "openai/resources/index.mjs";
import Resume from "../models/resume.js";
import ai from "../configs/ai.js";
 
 
// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
 try{
    const { userContent} = req.body ;
    if(!userContent){
        return res.status(400).json({message: "missing request field"})
    }
 
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "Your task is to enhance the professional summary of a resume. The summary should be 1-2 sentences, highlighting key skills, experience, and career objectives. Make it compelling and ATS-friendly, and only return text with no options or anything else.",
        },
        {
            role: "user",
            content: userContent,
        },
    ],
    })
    const enhancehContent = response.choices[0].message.content;
 
        return res.status(200).json({enhancehContent})
 
 
 }catch (error){
            return res.status(400).json({message: error.message });
 
 
 }};
 
 
// POST: /api/ai/enhance-job-desc
export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;
 
    if (!userContent) {
      return res.status(400).json({ message: "missing request field" });
    }
 
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Your task is to enhance the job description of a resume. The job description should be only 1-2 sentences, also highlighting key responsibilities and achievements. Use action verbs and quantifiable results where possible. Make it ATS-friendly and only return the text, with no options or anything else.",
        },
        {
            role: "user",
            content: userContent,
        },
    ],
    })
    const enhancehContent = response.choices[0].message.content;
 
        return res.status(200).json({enhancehContent})
 
 
 }catch (error){
            return res.status(400).json({message: error.message });
 
 
 }};
 
 
 
 
//POST : /api/ai/upload-resume
 
export const uploadResume = async (req, res) => {
  try {
   
    const {resumeText , title} = req.body;
    const userId = req.userId;
    if(!resumeText){
         return res.status(400).json({ message: "missing request field" });
 
    }
 
    const systemPromt = "you are an expert AI Agent to extract data from resume";
    const userPromt = `extract data from this resume: ${resumeText} 
     Provide data in the follwoing JSON formet with no additional text before or after :
     
     {  professional_summary: {type: String, default: ""},
    skills: [{type: String}],
    personal_info:{
            image :  {type: String, default: ""},
            full_name :{type: String, default: ""},
            profession:{type: String, default: ""},
            email:{type: String, default: ""},
            phone:{type: String, default: ""},
            location: {type: String, default: ""},
            linkedin :{type: String, default: ""},
            website :{type: String, default: ""}
        },
        experience : [
            {
                company: {type: String},
                position: {type: String },
                start_date: {type: String},
                end_date: {type: String},
                description : {type: String},
                is_current : {type: Boolean}
            }
        ],
        project: [
            {
               name: {type: String},
               type: {type: String},
              description: {type: String},
               
            }
        ],
         education : [
            {
                institution: {type: String},
                degree: {type: String },
                field: {type: String},
                graduation_date: {type: String},
                gpa : {type: String},
          }]}`;
 
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content: systemPromt,
        },
        {
            role: "user",
            content: userPromt,
        },
    ],
    response_format : {type: 'json_object'}
    })
    const extrectedData = response.choices[0].message.content;
    const parsedData = JSON. parse(extrectedData);
    const newResume = await Resume.create({userId, title, ...parsedData})
        res.json({ resumeId : newResume._id})
 
 
 }catch (error){
            return res.status(400).json({message: error.message });
 
 
 }};