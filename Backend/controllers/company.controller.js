import {Company} from "../models/company.model.js";
export const registerCompany = async (req,res) => {
    try{
        const {CompanyName} = req.body;
        if(!CompanyName){
            return res.status(400).json({
                  message:"Company name is required",
                  success:false
            });
        }
        let company = await Company.findOne({name:CompanyName});
        if(company){
            return res.status(400).json({
                message:"You can't register same company ",
                success:false
            })
        };
        company = await Company.create({
            name:CompanyName,
            userId:req.id
        });

        return res.status(201).json({
            message:"Company register succesfully",
            company,
            success:true
        })  
    } catch(error){
        console.log(error);
    }
}
   export  const getCompany = async (req,res) => {
  try {
    const userId = req.id // logges in user id 
    const companies = await Company.find({userId});
    return res.status(404).json({
        message:"Companies not found",
        success:"false"
    })
  } catch(error) {
    console.log(error);
  }
   }
      // get company by id 
       export const getCompanyById = async (req,res) => {
        try{
            const companyId = req.params.id;
            const company = await Company.findById(companyId);
            if(!company){
                return res.status(404).json({
                    message:"Company not found",
                    success:"false"
                })
            }
               return res.status(200).json({
                company,
                success:true
               })
        } catch (error) {
            console.log(error);
        }
       }   
       export const updateCompany = async (req, res) => {
        try{
            const {name, description, website, location} = req.body;
            const file = req.file;
            //idhar cloudinary ayega 
            const updateDate = {name, description, website, location}
               const company = await Company.findByIdAndUpdate(req.params.id,
                updateDate,{new: true});
                if (!company) {
                return res.status(404).json({
                    message:"Company not found",
                })
                }
            return res.status(200).json({
                message:"Company information updated",
                success:true
            });
        }   catch(error){
            console.log(error);
        }
    }