import areaOfExpModel from "../models/areaOfExpModel.js";
import hireDeveloperFormModel from "../models/hireDeveloperFormModel.js";
import teamModel from "../models/teamModel.js";
import timeModel from "../models/timeModel.js";
import {
  areaOfExpertiseStorage,
  teamPicStorage,
  timePicStorage,
} from "../middleware/uploadExpTeamTimeMiddleware.js";
import multer from "multer";

// Middleware for image upload
const uploadExpertisePic = multer({ storage: areaOfExpertiseStorage }).single(
  "image"
);
const uploadTeamPic = multer({ storage: teamPicStorage }).single("image");
const uploadTimePic = multer({ storage: timePicStorage }).single("image");
/********************************  
|                               |
|  1. ADD EXPERTISE,ADD TEAM    |
|                               |
********************************/

export const addExpertiseController = async (req, res) => {
  uploadExpertisePic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Expertise Image Upload Failed",
        error: err.message || "Unknown error occurred during image upload.",
      });
    }

    try {
      const { title } = req.body;

      // Validation checks
      if (!title) {
        return res.status(400).send({
          success: false,
          message: "Title field is mandatory",
        });
      }

      const exist = await areaOfExpModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This Expertise already exists",
        });
      }

      // Create new expertise entry
      const newExp = new areaOfExpModel({ title });

      // Check if an image file is provided and set the imageURL
      if (req.file && req.file.path) {
        newExp.imageURL = req.file.path;
      }

      await newExp.save();

      res.status(200).send({
        success: true,
        message: "Expertise added successfully",
        newExp,
      });
    } catch (error) {
      console.log("Error in adding Expertise:", error);
      res.status(500).send({
        success: false,
        message: "Error in adding Expertise",
        error: error.message || "Unknown error occurred.",
      });
    }
  });
};

export const addTeamController = async (req, res) => {
  uploadTeamPic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Team Pic Upload Failed",
        error: err,
      });
    }
    try {
      const { title } = req.body;

      if (!title) {
        return res.status(400).send({ message: "Title is mandatory" });
      }

      const exist = await teamModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This No of team already Exists",
        });
      }

      const newteam = new teamModel({ title });
      if (req.file && req.file.path) {
        newteam.imageURL = req.file.path;
      }
      await newteam.save();
      res.status(200).send({
        success: true,
        message: "Team Added Successfully",
        newteam,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error in adding team",
        error,
      });
    }
  });
};

export const addTimeController = async (req, res) => {
  uploadTimePic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Time Pic Upload Failed",
        error: err,
      });
    }
    try {
      const { title } = req.body;

      if (!title) {
        return res.status(400).send({ message: "Time title is mandatory" });
      }

      const exist = await timeModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This Time already Exists",
        });
      }

      const newTime = new timeModel({ title });
      if (req.file && req.file.path) {
        newTime.imageURL = req.file.path;
      }
      await newTime.save();
      res.status(200).send({
        success: true,
        message: "Time Added Successfully",
        newTime,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error in adding time",
        error,
      });
    }
  });
};
/********************************  
|                               |
|  2. GET ALL EXPERTISE         |
|                               |
********************************/

export const getExpertiseController = async (req, res) => {
  try {
    const expertises = await areaOfExpModel.find({}).sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "ALL Expertises",
      total: expertises.length,
      expertises,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting all Expertise",
    });
  }
};
export const getTeamController = async (req, res) => {
  try {
    const team = await teamModel.find({}).sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "TEAMS",
      total: team.length,
      team,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting team",
    });
  }
};

export const getTimeController = async (req, res) => {
  try {
    const time = await timeModel.find({}).sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "TIME",
      total: time.length,
      time,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting time",
    });
  }
};

export const getSingleExpController = async (req, res) => {
  try {
    const exp = await areaOfExpModel.findById(req.params.eid);
    if (!exp) {
      return res.status(400).send({
        success: false,
        message: "Expertise Not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Expertise Fetched Successfully",
      exp,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting Single Expertise",
      error,
    });
  }
};
/********************************  
|                               |
|  3. UPDATE ALL EXPERTISE      |
|                               |
********************************/

export const updateExpertiseController = async (req, res) => {
  uploadExpertisePic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Expertise Image Upload Failed",
        error: err,
      });
    }
    try {
      const { title } = req.body;

      // Validation checks
      if (!title) {
        return res.status(400).send({ message: "Title field is mandatory" });
      }

      const exist = await areaOfExpModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This Expertise already exists",
        });
      }

      // Create new expertise entry
      const newExp = new areaOfExpModel({ title });

      if (req.file && req.file.path) {
        newExp.imageURL = req.file.path;
      } else if (exist && exist.imageURL) {
        newExp.imageURL = exist.imageURL;
      }

      await newExp.save();

      res.status(200).send({
        success: true,
        message: "Expertise added successfully",
        newExp,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error in adding Expertise",
        error,
      });
    }
  });
};

export const updateTeamController = async (req, res) => {
  uploadTeamPic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Team Pic Upload Failed",
        error: err,
      });
    }
    try {
      const { title } = req.body;

      if (!title) {
        return res.status(400).send({ message: "Title is mandatory" });
      }

      const exist = await teamModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This No of team already Exists",
        });
      }

      const newteam = new teamModel({ title });
      if (req.file && req.file.path) {
        newteam.imageURL = req.file.path;
      } else if (exist && exist.imageURL) {
        newteam.imageURL = exist.imageURL;
      }
      await newteam.save();
      res.status(200).send({
        success: true,
        message: "Team Added Successfully",
        newteam,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error in adding team",
        error,
      });
    }
  });
};

export const updateTimeController = async (req, res) => {
  uploadTimePic(req, res, async (err) => {
    if (err) {
      return res.status(400).send({
        success: false,
        message: "Time Pic Upload Failed",
        error: err,
      });
    }
    try {
      const { title } = req.body;

      if (!title) {
        return res.status(400).send({ message: "Time title is mandatory" });
      }

      const exist = await timeModel.findOne({ title });
      if (exist) {
        return res.status(400).send({
          success: false,
          message: "This Time already Exists",
        });
      }

      const newTime = new timeModel({ title });
      if (req.file && req.file.path) {
        newTime.imageURL = req.file.path;
      } else if (exist && exist.imageURL) {
        newTime.imageURL = exist.imageURL;
      }
      await newTime.save();
      res.status(200).send({
        success: true,
        message: "Time Added Successfully",
        newTime,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: "Error in adding time",
        error,
      });
    }
  });
};
/********************************  
|                               |
|  4. DELETE ALL EXPERTISE      |
|                               |
********************************/

export const deleteExpertiseController = async (req, res) => {
  try {
    await areaOfExpModel.findByIdAndDelete(req.params.eid);
    res.status(200).send({
      success: true,
      message: "Expertise deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in deleting expertise",
      error,
    });
  }
};

export const deleteTeamController = async (req, res) => {
  try {
    await teamModel.findByIdAndDelete(req.params.tid);
    res.status(200).send({
      success: true,
      message: "team deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in deleting team",
      error,
    });
  }
};

export const deleteTimeController = async (req, res) => {
  try {
    await timeModel.findByIdAndDelete(req.params.tid);
    res.status(200).send({
      success: true,
      message: "time deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in deleting time",
      error,
    });
  }
};

/********************************  
|                               |
|  5. POST A FORM FOR HIRING    |
|                               |
********************************/

export const hireDeveloperController = async (req, res) => {
  try {
    const {
      name,
      email,
      companyWebsiteURL,
      reference,
      phone,
      area,
      team,
      time,
    } = req.body;
    if (
      !name ||
      !email ||
      !companyWebsiteURL ||
      !reference ||
      !phone ||
      !area ||
      !time ||
      !team
    ) {
      return res.status(400).send({ message: "Every field is mandatory" });
    }
    const alreadyApplied = await hireDeveloperFormModel.findOne({
      area,
      time,
      team,
    });

    if (alreadyApplied) {
      return res.status(400).send({
        success: false,
        message: "Already applied for this job",
      });
    }
    const newForm = new hireDeveloperFormModel({
      name,
      email,
      companyWebsiteURL,
      reference,
      phone,
      area,
      team,
      time,
    });
    await newForm.save();
    res.status(200).send({
      success: true,
      message: "Application Submitted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Sending Application",
      error,
    });
  }
};

export const getHireDeveloperApp = async (req, res) => {
  try {
    const hiringcan = await hireDeveloperFormModel
      .find()
      .sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "Hiring Candidates Fetched",
      total: hiringcan.length,
      hiringcan,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting Hiring Candidates",
      error,
    });
  }
};
