const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { users, jobs } = require('./data');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI);

const importData = async () => {
  try {
    // Clear all existing data
    await Application.deleteMany();
    await Job.deleteMany();
    await User.deleteMany();

    // Import Users
    // Hash passwords first
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
        return user;
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);

    // Get the employer user
    const employerUser = createdUsers.find(user => user.role === 'employer');

    // Attach the employer to jobs
    const sampleJobs = jobs.map((job) => {
      return { ...job, employer: employerUser._id };
    });

    await Job.insertMany(sampleJobs);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Application.deleteMany();
    await Job.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
