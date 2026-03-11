const bcrypt = require('bcryptjs');

const users = [
  { name: 'Admin', email: 'admin@example.com', password: 'password123', role: 'admin' },
  { name: 'Tech Corp', email: 'employer@techcorp.com', password: 'password123', role: 'employer' },
  { name: 'Bharat Solutions', email: 'employer@bharatsolutions.in', password: 'password123', role: 'employer' },
  { name: 'Zoho India', email: 'hr@zoho.in', password: 'password123', role: 'employer' },
  { name: 'Infosys Ltd', email: 'career@infosys.com', password: 'password123', role: 'employer' },
  { name: 'TCS Careers', email: 'hr@tcs.com', password: 'password123', role: 'employer' },
  { name: 'Wipro Global', email: 'jobs@wipro.com', password: 'password123', role: 'employer' },
  { name: 'HCL Tech', email: 'recruitment@hcl.com', password: 'password123', role: 'employer' },
  { name: 'L&T Construction', email: 'hr@lntec.com', password: 'password123', role: 'employer' },
  { name: 'Reliance Industries', email: 'hr@ril.com', password: 'password123', role: 'employer' },
];

const TN_DISTRICTS = [
  'Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Tiruppur', 'Erode', 'Vellore', 
  'Thoothukudi', 'Nagercoil', 'Thanjavur', 'Dindigul', 'Hosur', 'Sivakasi', 'Karaikudi', 
  'Kumbakonam', 'Neyveli', 'Pollachi', 'Rajapalayam', 'Gudiyatham', 'Pudukkottai', 'Theni',
  'Ariyalur', 'Chengalpattu', 'Kallakurichi', 'Kancheepuram', 'Kanyakumari', 'Karur', 
  'Krishnagiri', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 
  'Ranipet', 'Ramanathapuram', 'Sivagangai', 'Tenkasi', 'Tiruvallur', 'Tiruvannamalai', 
  'Tiruvarur', 'Tirunelveli', 'Viluppuram', 'Virudhunagar'
];

const INDIAN_METROS = [
  { city: 'Bangalore', state: 'Karnataka' },
  { city: 'Hyderabad', state: 'Telangana' },
  { city: 'Mumbai', state: 'Maharashtra' },
  { city: 'New Delhi', state: 'Delhi' },
  { city: 'Chennai', state: 'Tamil Nadu' },
  { city: 'Kolkata', state: 'West Bengal' },
  { city: 'Pune', state: 'Maharashtra' },
  { city: 'Ahmedabad', state: 'Gujarat' },
  { city: 'Gurgaon', state: 'Haryana' },
  { city: 'Noida', state: 'Uttar Pradesh' },
  { city: 'Kochi', state: 'Kerala' },
  { city: 'Thiruvananthapuram', state: 'Kerala' },
  { city: 'Chandigarh', state: 'Punjab' },
  { city: 'Jaipur', state: 'Rajasthan' },
  { city: 'Lucknow', state: 'Uttar Pradesh' },
  { city: 'Bhopal', state: 'Madhya Pradesh' },
  { city: 'Guwahati', state: 'Assam' },
  { city: 'Raipur', state: 'Chhattisgarh' },
  { city: 'Bhubaneswar', state: 'Odisha' },
  { city: 'Ranchi', state: 'Jharkhand' },
  { city: 'Dehradun', state: 'Uttarakhand' },
  { city: 'Mysore', state: 'Karnataka' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh' },
  { city: 'Vijayawada', state: 'Andhra Pradesh' },
  { city: 'Indore', state: 'Madhya Pradesh' },
  { city: 'Nagpur', state: 'Maharashtra' }
];

const IT_COMPANIES = [
  'TCS', 'Infosys', 'Wipro', 'HCL Tech', 'Cognizant', 'Accenture', 'Capgemini', 'IBM', 
  'Tech Mahindra', 'LTIMindtree', 'Oracle', 'Cisco', 'Amazon', 'Google India', 'Microsoft India', 
  'Zoho', 'Freshworks', 'Swiggy', 'Zomato', 'Paytm', 'PhonePe', 'Ola Electric', 'Postman',
  'BrowserStack', 'Nykaa', 'Lenskart', 'Meesho', 'Flipkart', 'Blinkit', 'Zepto'
];

const NON_IT_COMPANIES = [
  'L&T Construction', 'Reliance Industries', 'Adani Power', 'Tata Motors', 'Mahindra & Mahindra', 
  'ICICI Bank', 'HDFC Bank', 'SBI', 'ITC Limited', 'HUL', 'Asian Paints', 'Maruti Suzuki', 
  'Sun Pharma', 'Cipla', 'Apollo Hospitals', 'TVS Motors', 'Ashok Leyland', 'MRF Tyres',
  'Bharat Petroleum', 'Indian Oil', 'Blue Dart', 'Delhivery', 'Raymond Ltd', 'Vedanta'
];

const IT_ROLES = [
  'Python Developer', 'Full Stack Developer', 'Data Analyst', 'React Developer',
  'Node.js Developer', 'Java Developer', 'Data Scientist', 'Machine Learning Engineer',
  'DevOps Engineer', 'Cloud Architect', 'Cybersecurity Specialist', 'UI/UX Designer',
  'Product Manager', 'QA Automation Engineer', 'Systems Admin', 'Flutter Developer',
  'Blockchain Developer', 'Mobile App Developer', 'Golang Developer', 'SEO Specialist'
];

const NON_IT_ROLES = [
  'Mechanical Engineer', 'Civil Engineer', 'Electrical Engineer', 'HR Manager', 
  'Sales Specialist', 'Marketing Lead', 'Content Writer', 'Accountant', 
  'Operations Head', 'Production Supervisor', 'Quality Analyst', 'Site Supervisor',
  'Architect', 'Graphic Designer', 'Financial Analyst', 'Store Manager', 'Branch Manager'
];

const jobs = [];
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Helper to generate 750+ jobs
const totalJobsNeeded = 750;

for (let i = 0; i < totalJobsNeeded; i++) {
  const isIT = Math.random() < 0.6; // 60% IT, 40% Non-IT
  const company = rand(isIT ? IT_COMPANIES : NON_IT_COMPANIES);
  const role = rand(isIT ? IT_ROLES : NON_IT_ROLES);
  
  // Geographical split: 30% TN Districts, 70% Major Indian Cities (including Metros)
  let locationData;
  if (Math.random() < 0.3) {
    locationData = { city: rand(TN_DISTRICTS), state: 'Tamil Nadu' };
  } else {
    locationData = rand(INDIAN_METROS);
  }
  
  const location = `${locationData.city}, ${locationData.state}`;
  const baseSalary = isIT ? Math.floor(Math.random() * 35) + 5 : Math.floor(Math.random() * 18) + 3;
  const maxSalary = baseSalary + Math.floor(Math.random() * 15) + 2;
  const salaryStr = `₹${baseSalary}L - ₹${maxSalary}L`;

  jobs.push({
    title: role,
    company: company,
    location: location,
    salary: salaryStr,
    type: rand(['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']),
    description: `Career opportunity at ${company} for the role of ${role}. Located in ${location}, this position offers a competitive salary of ${salaryStr} and the chance to work with the industry's best minds.`,
    tags: [role.split(' ')[0], isIT ? 'Tech' : 'Core', locationData.state, 'Hiring India'],
    requirements: [
      `Deep expertise in ${role}`,
      'Excellent verbal and written communication',
      'Proven track record of success in similar roles',
      'Relevant certification or degree'
    ],
  });
}

module.exports = { users, jobs };
