import React, { useState, useRef } from 'react';
import axios from 'axios';
// Make sure to import your CSS file like this in your React project
import './Signup.css';
import { useNavigate } from 'react-router-dom';
function Signup() {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [skills, setSkills] = useState('')
  const [location, setLocation] = useState('')
  const [phone, setPhone] = useState('')
  const [github, setGithub] = useState('')
  const [password, setPassword] = useState('')
  const [resume, setResume] = useState(null)
  const [resumeName, setResumeName] = useState('No file chosen')
  const fileInputRef = useRef(null)

  let navigate = useNavigate();
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file type (PDF or Word)
      const fileType = file.type;
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(fileType)) {
        alert('Please upload a valid PDF or Word document');
        return;
      }
      
      // Check file size (5MB max)
      const fileSize = file.size / 1024 / 1024; // in MB
      if (fileSize > 5) {
        alert('File size must be less than 5MB');
        return;
      }
      
      setResume(file);
      setResumeName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate passwords match
    const passwordInput = document.getElementById('newPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    if (passwordInput.value !== confirmPasswordInput.value) {
      alert('Passwords do not match');
      return;
    }
    
    // Create FormData to send file
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('skills', skills);
    formData.append('location', location);
    formData.append('phone', phone);
    formData.append('github', github);
    formData.append('password', password);
    if (resume) {
      formData.append('resume', resume);
    }
    
    console.log('Submitting:', { name, email, password, resume: resume ? resume.name : 'No resume' });
    
    // Make the API call with form data
    axios.post('http://localhost:8080/signup', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    .then(res => {
      console.log(res.data);
      // navigate('/dashboard');
    })
    .catch(err => {
      console.error("Error in User.js", err);
      alert('Error submitting form. Please try again.');
    });
  } 
  return (
    <div className="app-container1">
      {/* Navbar */}
      <nav className="navbar1">
        <div className="navbar-brand1">EasyApply</div>
        <div className="navbar-links1">
          <a href="#" className="navbar-link1">Home</a>
        </div>
      </nav>

      {/* Signup Form Section */}
      <div className="signup-section1">
        <div className="signup-card1">
          <h2 className="signup-title1">Create Your Account</h2>

          <form className="signup-form1">
            {/* Name */}
            <div>
              <label htmlFor="name" className="form-label1"  >Name</label>
              <input
                type="text"
                id="name1"
                className="form-input1"
                placeholder=""
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Father Name */}
            {/* <div>
              <label htmlFor="fatherName" className="form-label1">Father Name</label>
              <input
                type="text"
                id="fatherName"
                className="form-input1"
                placeholder=""
              />
            </div> */}

            {/* Mother Name */}
            {/* <div>
              <label htmlFor="motherName" className="form-label1">Mother Name</label>
              <input
                type="text"
                id="motherName"
                className="form-input1"
                placeholder=""
              />
            </div> */}

            {/* Email */}
            <div>
              <label htmlFor="email" className="form-label1" >Email</label>
              <input
                type="email"
                id="email"
                className="form-input1"
                placeholder=""
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Skills */}
            <div>
              <label htmlFor="skills" className="form-label1">Skills</label>
              <input
                type="text"
                id="skills"
                className="form-input1"
                placeholder="e.g., JavaScript, React, Node.js"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className="form-label1">Location</label>
              <input
                type="text"
                id="location"
                className="form-input1"
                placeholder="e.g., New York, USA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="form-label1">Phone Number</label>
              <input
                type="tel"
                id="phone"
                className="form-input1"
                placeholder="e.g., +1234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* GitHub */}
            <div>
              <label htmlFor="github" className="form-label1">GitHub link</label>
              <input
                type="text"
                id="github"
                className="form-input1"
                placeholder="e.g., yourusername"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
              />
            </div>

            {/* Mobile Number */}
            {/* <div>
              <label htmlFor="mobileNumber" className="form-label1">Mobile Number</label>
              <input
                type="tel"
                id="mobileNumber"
                className="form-input1"
                placeholder=""
              />
            </div> */}

            {/* Date of Birth */}
            {/* <div>
              <label htmlFor="dob" className="form-label1">Date of Birth</label>
              <input
                type="date"
                id="dob"
                className="form-input1"
              />
            </div> */}

            {/* Gender */}
            {/* <div>
              <label htmlFor="gender" className="form-label1">Gender</label>
              <select
                id="gender"
                className="form-select1"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div> */}

            {/* Nationality */}
            {/* <div>
              <label htmlFor="nationality" className="form-label1">Nationality</label>
              <input
                type="text"
                id="nationality"
                className="form-input1"
                placeholder="Enter your nationality"
              />
            </div> */}

            {/* Blood Group */}
            {/* <div>
              <label htmlFor="bloodGroup" className="form-label1">Blood Group</label>
              <select
                id="bloodGroup"
                className="form-select1"
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div> */}

            {/* Create New Password */}
            <div>
              <label htmlFor="newPassword" className="form-label1">Create new Password</label>
              <input
                type="password"
                id="newPassword"
                className="form-input1"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="form-label1">Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                className="form-input1"
                placeholder="Confirm password"
              />
            </div>

            {/* Resume Upload */}
            <div>
              <label htmlFor="resume" className="form-label1">Upload Resume</label>
              <div className="file-upload-container">
                <input
                  type="file"
                  id="resume"
                  ref={fileInputRef}
                  className="file-input"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <div className="file-upload-btn" onClick={() => fileInputRef.current.click()}>
                  Choose File
                </div>
                <span className="file-name">{resumeName}</span>
              </div>
              <div className="file-format-hint">
                Supported formats: PDF, DOC, DOCX (Max 5MB)
              </div>
            </div>

            {/* Login Link */}
            <div className="login-link-container1">
              <span className="login-link-text1">Already have an account? </span>
              <a href="#" className="login-link">Login Here</a>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="signup-button1"
             onClick={handleSubmit}>
              Sign up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
