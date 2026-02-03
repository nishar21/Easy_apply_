import React, { useState, useEffect } from 'react';

// Updated coursesData to include 'Online' and 'Part-time' courses
const coursesData = [
  {
    id: 1,
    title: 'Bachelor of Technology',
    duration: '4 Years',
    mode: 'Full-time',
    fees: '50 K-1.5 L INR',
    description: 'BTech or Bachelor of Technology is a professional four-year undergraduate course that covers all the fields of engineering as well...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYg9dN20vwD6w9Grtn2JmxCmI5SJ1N0_y9IpvV5g0XFQe8E0N4xPiQLUplqf75uHc7BUM6Azox0p8sxkNL-iJ6TWf_nGJ4wYcMG73LnDNsuZ_u5lqps5MLRoHy7ympOFWJgtd7jlXEC1GYCf-kUlkTOLAogveZduNIv1XFduHQ0rkwbI0PDzOvc0JDedfbeFNlEsqcgKZTGCOb2RgXt1_H412m4_jF7fv64WxjRjtDC5h45HvSXlXYeeaI0UvahcFTVptHvVSAXqs',
    industryFields: ['Engineering', 'Technology'],
  },
  {
    id: 2,
    title: 'Bachelor of Science',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '30 K-1.2 L INR',
    description: 'Bachelor of Science is a popular undergraduate degree program that provides students with a strong foundation in scientific principles and methodologies...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8a0H0Wju4WSe31WkqRkQNnzUzoXc_39beKujHVpa1eaOSowre7gZpFWfuIynFVmIgzwe7d_8HBleTRjYrTs9Vz8fHc-BPwke4bbXWF9rtzunIst1aHYAKiopLP9yzNiPLcP7ansPwPognY4EdQAPQORjekn3h27yQfLW6RJ7XetvFTaFzFbwrQpwLLra3hRSZV243maum5pI-LnBAIDbUk1CPvNjwnPGMw39Yweir1XfH27QbE58xTAY-yqxDJQHIkyPW4-rSc8',
    industryFields: ['Science', 'Healthcare'],
  },
  {
    id: 3,
    title: 'Master of Business Administration',
    duration: '2 Years',
    mode: 'Full-time',
    fees: '2 L-5 L INR',
    description: 'An MBA is a graduate degree that provides theoretical and practical training for business management. It covers various areas of business administration...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAukGmwMIabe3awjBOinbg_VbzBtc1DUd9QTXLRnCVTJ-TovQIPsFA6gGeI3tUbraH1qcfYQvTp2jdAnLQvWLZmSpH3hmDfYflWpJAUCGW8dwPg2qTL4e5OO_XuGvrp8ZpKEFn_p_u7yiwJF8Tyvwv2ZVoHeNZa6EcBuSmH2GUg0mMrK-8oHnH9afULGGL7CDPDvCCpdfQw2h_Rbb9tpKpM-CYPGL8X8O_kRiXY_1YpI8cSdc2iSr9L_YC60EkS0xIMOas0a12v9q4',
    industryFields: ['Business', 'Management', 'Finance'],
  },
  {
    id: 4,
    title: 'Bachelor of Arts',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '10 K-80 K INR',
    description: 'Bachelor of Arts is an undergraduate degree program that provides a broad foundation in the humanities and social sciences...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8H0Xj_nJ5T3nL9Z_d_V6s-wJjG3b2KqQ5O2Xz5O7U8N9R0QoJ8eJ2N4u0k2zXm9lXwYk6N3P0Gv9I6N6d-vK7bS7D7_w5_g5D5J_o5Y_n_l7W3J_q4J7J3D3E9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Arts', 'Media', 'Education'],
  },
  {
    id: 5,
    title: 'Bachelor of Commerce',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '20 K-1 L INR',
    description: 'B.Com is an undergraduate degree that prepares students for careers in accounting, finance, banking, and other commerce-related fields...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yK2K_6g5b6C5b-x0z-C6g5J_c5Q8k5C4y_w7I6P6f7G7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Commerce', 'Finance', 'Accounting'],
  },
  {
    id: 6,
    title: 'Bachelor of Business Administration',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '50 K-2 L INR',
    description: 'BBA is an undergraduate business management course that provides students with a fundamental understanding of business concepts...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3kL7L_u8T9k8k9V_k_r7Y8y_n4d9Q0s6W7V4e8E0N4xPiQLUplqf75uHc7BUM6Azox0p8sxkNL-iJ6TWf_nGJ4wYcMG73LnDNsuZ_u5lqps5MLRoHy7ympOFWJgtd7jlXEC1GYCf-kUlkTOLAogveZduNIv1XFduHQ0rkwbI0PDzOvc0JDedfbeFNlEsqcgKZTGCOb2RgXt1_H412m4_jF7fv64WxjRjtDC5h45HvSXlXYeeaI0UvahcFTVptHvVSAXqs',
    industryFields: ['Business', 'Management'],
  },
  {
    id: 7,
    title: 'Master of Arts',
    duration: '2 Years',
    mode: 'Full-time',
    fees: '15 K-70 K INR',
    description: 'Master of Arts is a postgraduate degree program that covers a wide range of subjects in the humanities, social sciences, and fine arts...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9wB2C5qR8s2p4T4p8m2D-g5n7t9w1a8x9x3t7v4y2D0G9d8j3k1h5F6g7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Arts', 'Education', 'Media'],
  },
  {
    id: 8,
    title: 'Master of Science',
    duration: '2 Years',
    mode: 'Full-time',
    fees: '40 K-1.8 L INR',
    description: 'MS is a postgraduate degree program for students seeking advanced knowledge and skills in a specific scientific or technical field...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8a0H0Wju4WSe31WkqRkQNnzUzoXc_39beKujHVpa1eaOSowre7gZpFWfuIynFVmIgzwe7d_8HBleTRjYrTs9Vz8fHc-BPwke4bbXWF9rtzunIst1aHYAKiopLP9yzNiPLcP7ansPwPognY4EdQAPQORjekn3h27yQfLW6RJ7XetvFTaFzFbwrQpwLLra3hRSZV243maum5pI-LnBAIDbUk1CPvNjwnPGMw39Yweir1XfH27QbE58xTAY-yqxDJQHIkyPW4-rSc8',
    industryFields: ['Science', 'Technology', 'Research'],
  },
  {
    id: 9,
    title: 'Bachelor of Pharmacy',
    duration: '4 Years',
    mode: 'Full-time',
    fees: '70 K-2 L INR',
    description: 'B.Pharm is an undergraduate program that focuses on the study of drugs and medicines, including their properties and uses...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3kL7L_u8T9k8k9V_k_r7Y8y_n4d9Q0s6W7V4e8E0N4xPiQLUplqf75uHc7BUM6Azox0p8sxkNL-iJ6TWf_nGJ4wYcMG73LnDNsuZ_u5lqps5MLRoHy7ympOFWJgtd7jlXEC1GYCf-kUlkTOLAogveZduNIv1XFduHQ0rkwbI0PDzOvc0JDedfbeFNlEsqcgKZTGCOb2RgXt1_H412m4_jF7fv64WxjRjtDC5h45HvSXlXYeeaI0UvahcFTVptHvVSAXqs',
    industryFields: ['Healthcare', 'Pharmaceuticals'],
  },
  {
    id: 10,
    title: 'Bachelor of Computer Applications',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '40 K-1.5 L INR',
    description: 'BCA is a popular undergraduate course that focuses on computer applications and software development...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8H0Xj_nJ5T3nL9Z_d_V6s-wJjG3b2KqQ5O2Xz5O7U8N9R0QoJ8eJ2N4u0k2zXm9lXwYk6N3P0Gv9I6N6d-vK7bS7D7_w5_g5D5J_o5Y_n_l7W3J_q4J7J3D3E9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Technology', 'Software Development'],
  },
  {
    id: 11,
    title: 'Bachelor of Fine Arts',
    duration: '4 Years',
    mode: 'Full-time',
    fees: '25 K-1 L INR',
    description: 'BFA is a professional degree in visual or performing arts, offering a comprehensive education in various artistic disciplines...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAukGmwMIabe3awjBOinbg_VbzBtc1DUd9QTXLRnCVTJ-TovQIPsFA6gGeI3tUbraH1qcfYQvTp2jdAnLQvWLZmSpH3hmDfYflWpJAUCGW8dwPg2qTL4e5OO_XuGvrp8ZpKEFn_p_u7yiwJF8Tyvwv2ZVoHeNZa6EcBuSmH2GUg0mMrK-8oHnH9afULGGL7CDPDvCCpdfQw2h_Rbb9tpKpM-CYPGL8X8O_kRiXY_1YpI8cSdc2iSr9L_YC60EkS0xIMOas0a12v9q4',
    industryFields: ['Arts', 'Media', 'Design'],
  },
  {
    id: 12,
    title: 'Master of Commerce',
    duration: '2 Years',
    mode: 'Full-time',
    fees: '30 K-1.5 L INR',
    description: 'M.Com is a postgraduate degree program that provides advanced knowledge in commerce, accounting, and finance...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9wB2C5qR8s2p4T4p8m2D-g5n7t9w1a8x9x3t7v4y2D0G9d8j3k1h5F6g7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Commerce', 'Finance', 'Accounting'],
  },
  {
    id: 13,
    title: 'Bachelor of Design',
    duration: '4 Years',
    mode: 'Full-time',
    fees: '1 L-3 L INR',
    description: 'B.Des is an undergraduate course that focuses on design principles, creativity, and practical skills in various design disciplines...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yK2K_6g5b6C5b-x0z-C6g5J_c5Q8k5C4y_w7I6P6f7G7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Design', 'Arts'],
  },
  {
    id: 14,
    title: 'Bachelor of Architecture',
    duration: '5 Years',
    mode: 'Full-time',
    fees: '80 K-2 L INR',
    description: 'B.Arch is a professional degree program that prepares students for a career in architecture, urban design, and related fields...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9wB2C5qR8s2p4T4p8m2D-g5n7t9w1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Architecture', 'Construction'],
  },
  {
    id: 15,
    title: 'Bachelor of Medicine, Bachelor of Surgery',
    duration: '5.5 Years',
    mode: 'Full-time',
    fees: '1 L-10 L INR',
    description: 'MBBS is a professional degree that prepares students for a career as a medical doctor...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8a0H0Wju4WSe31WkqRkQNnzUzoXc_39beKujHVpa1eaOSowre7gZpFWfuIynFVmIgzwe7d_8HBleTRjYrTs9Vz8fHc-BPwke4bbXWF9rtzunIst1aHYAKiopLP9yzNiPLcP7ansPwPognY4EdQAPQORjekn3h27yQfLW6RJ7XetvFTaFzFbwrQpwLLra3hRSZV243maum5pI-LnBAIDbUk1CPvNjwnPGMw39Yweir1XfH27QbE58xTAY-yqxDJQHIkyPW4-rSc8',
    industryFields: ['Healthcare'],
  },
  {
    id: 16,
    title: 'Bachelor of Dental Surgery',
    duration: '5 Years',
    mode: 'Full-time',
    fees: '50 K-3 L INR',
    description: 'BDS is a professional degree that prepares students for a career in dentistry...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAukGmwMIabe3awjBOinbg_VbzBtc1DUd9QTXLRnCVTJ-TovQIPsFA6gGeI3tUbraH1qcfYQvTp2jdAnLQvWLZmSpH3hmDfYflWpJAUCGW8dwPg2qTL4e5OO_XuGvrp8ZpKEFn_p_u7yiwJF8Tyvwv2ZVoHeNZa6EcBuSmH2GUg0mMrK-8oHnH9afULGGL7CDPDvCCpdfQw2h_Rbb9tpKpM-CYPGL8X8O_kRiXY_1YpI8cSdc2iSr9L_YC60EkS0xIMOas0a12v9q4',
    industryFields: ['Healthcare'],
  },
  {
    id: 17,
    title: 'Bachelor of Education',
    duration: '2 Years',
    mode: 'Full-time',
    fees: '20 K-1 L INR',
    description: 'B.Ed is a professional degree that prepares students for a career in teaching...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8H0Xj_nJ5T3nL9Z_d_V6s-wJjG3b2KqQ5O2Xz5O7U8N9R0QoJ8eJ2N4u0k2zXm9lXwYk6N3P0Gv9I6N6d-vK7bS7D7_w5_g5D5J_o5Y_n_l7W3J_q4J7J3D3E9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Education'],
  },
  {
    id: 18,
    title: 'Bachelor of Law',
    duration: '3 Years',
    mode: 'Full-time',
    fees: '30 K-1.5 L INR',
    description: 'LLB is a professional degree in law that prepares students for a career as a lawyer or legal professional...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2yK2K_6g5b6C5b-x0z-C6g5J_c5Q8k5C4y_w7I6P6f7G7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Law'],
  },
  {
    id: 19,
    title: 'Master of Law',
    duration: '1 Year',
    mode: 'Full-time',
    fees: '25 K-1.2 L INR',
    description: 'LLM is a postgraduate degree program in law for students seeking advanced knowledge in a specialized area of law...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9wB2C5qR8s2p4T4p8m2D-g5n7t9w1a8x9x3t7v4y2D0G9d8j3k1h5F6g7E4d9eE9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Law'],
  },
  {
    id: 20,
    title: 'Chartered Accountancy',
    duration: '5 Years',
    mode: 'Full-time',
    fees: '1 L-3 L INR',
    description: 'CA is a professional certification program that prepares students for a career in accounting and finance...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3kL7L_u8T9k8k9V_k_r7Y8y_n4d9Q0s6W7V4e8E0N4xPiQLUplqf75uHc7BUM6Azox0p8sxkNL-iJ6TWf_nGJ4wYcMG73LnDNsuZ_u5lqps5MLRoHy7ympOFWJgtd7jlXEC1GYCf-kUlkTOLAogveZduNIv1XFduHQ0rkwbI0PDzOvc0JDedfbeFNlEsqcgKZTGCOb2RgXt1_H412m4_jF7fv64WxjRjtDC5h45HvSXlXYeeaI0UvahcFTVptHvVSAXqs',
    industryFields: ['Accounting', 'Finance'],
  },
  {
    id: 21,
    title: 'Online Master of Business Administration',
    duration: '2 Years',
    mode: 'Online',
    fees: '1 L-3 L INR',
    description: 'An online MBA provides flexibility for working professionals to enhance their business management skills from anywhere...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAukGmwMIabe3awjBOinbg_VbzBtc1DUd9QTXLRnCVTJ-TovQIPsFA6gGeI3tUbraH1qcfYQvTp2jdAnLQvWLZmSpH3hmDfYflWpJAUCGW8dwPg2qTL4e5OO_XuGvrp8ZpKEFn_p_u7yiwJF8Tyvwv2ZVoHeNZa6EcBuSmH2GUg0mMrK-8oHnH9afULGGL7CDPDvCCpdfQw2h_Rbb9tpKpM-CYPGL8X8O_kRiXY_1YpI8cSdc2iSr9L_YC60EkS0xIMOas0a12v9q4',
    industryFields: ['Business', 'Management'],
  },
  {
    id: 22,
    title: 'Part-time Bachelor of Technology',
    duration: '5 Years',
    mode: 'Part-time',
    fees: '40 K-1 L INR',
    description: 'A part-time BTech allows students to pursue an engineering degree while balancing other commitments...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYg9dN20vwD6w9Grtn2JmxCmI5SJ1N0_y9IpvV5g0XFQe8E0N4xPiQLUplqf75uHc7BUM6Azox0p8sxkNL-iJ6TWf_nGJ4wYcMG73LnDNsuZ_u5lqps5MLRoHy7ympOFWJgtd7jlXEC1GYCf-kUlkTOLAogveZduNIv1XFduHQ0rkwbI0PDzOvc0JDedfbeFNlEsqcgKZTGCOb2RgXt1_H412m4_jF7fv64WxjRjtDC5h45HvSXlXYeeaI0UvahcFTVptHvVSAXqs',
    industryFields: ['Engineering', 'Technology'],
  },
  {
    id: 23,
    title: 'Online Bachelor of Arts',
    duration: '3 Years',
    mode: 'Online',
    fees: '8 K-60 K INR',
    description: 'An online BA degree offers a flexible way to earn a liberal arts degree from anywhere in the world...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8H0Xj_nJ5T3nL9Z_d_V6s-wJjG3b2KqQ5O2Xz5O7U8N9R0QoJ8eJ2N4u0k2zXm9lXwYk6N3P0Gv9I6N6d-vK7bS7D7_w5_g5D5J_o5Y_n_l7W3J_q4J7J3D3E9f-G5N8W2n0v9o1c4p-Y0q0K_n_n7S7D-Q6E7',
    industryFields: ['Arts', 'Education'],
  },
  {
    id: 24,
    title: 'Part-time Master of Science',
    duration: '3 Years',
    mode: 'Part-time',
    fees: '35 K-1.5 L INR',
    description: 'This part-time MS program is designed for students who want to advance their scientific knowledge at a flexible pace...',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8a0H0Wju4WSe31WkqRkQNnzUzoXc_39beKujHVpa1eaOSowre7gZpFWfuIynFVmIgzwe7d_8HBleTRjYrTs9Vz8fHc-BPwke4bbXWF9rtzunIst1aHYAKiopLP9yzNiPLcP7ansPwPognY4EdQAPQORjekn3h27yQfLW6RJ7XetvFTaFzFbwrQpwLLra3hRSZV243maum5pI-LnBAIDbUk1CPvNjwnPGMw39Yweir1XfH27QbE58xTAY-yqxDJQHIkyPW4-rSc8',
    industryFields: ['Science', 'Research'],
  },
];

// Define the unique filter options based on the data
const uniqueDurations = [...new Set(coursesData.map(course => course.duration))].sort();
const uniqueModes = ['Full-time', 'Part-time', 'Online'];
const topSearches = ['Master of Arts', 'CA', 'MBA', 'B Pharmacy', 'BBA', 'BCA', 'BSc', 'M.Com', 'B.Com', 'MBBS', 'B.Arch', 'BDS', 'B.Des', 'B.Ed'];
const uniqueIndustries = [...new Set(coursesData.flatMap(course => course.industryFields))].sort();


const Courses = () => {
  const [isDurationOpen, setIsDurationOpen] = useState(false);
  const [isModeOpen, setIsModeOpen] = useState(false);
  const [isIndustryOpen, setIsIndustryOpen] = useState(false);
  const [selectedDurations, setSelectedDurations] = useState([]);
  const [selectedModes, setSelectedModes] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState(coursesData);

  // Function to handle changes in any filter
  const handleFilterChange = (filterType, value, isChecked) => {
    switch (filterType) {
      case 'duration':
        setSelectedDurations(prev =>
          isChecked ? [...prev, value] : prev.filter(item => item !== value)
        );
        break;
      case 'mode':
        setSelectedModes(prev =>
          isChecked ? [...prev, value] : prev.filter(item => item !== value)
        );
        break;
      case 'industry':
        setSelectedIndustries(prev =>
          isChecked ? [...prev, value] : prev.filter(item => item !== value)
        );
        break;
      default:
        break;
    }
  };

  // Effect hook to filter courses whenever selections change
  useEffect(() => {
    let newFilteredCourses = coursesData;

    // Filter by Duration
    if (selectedDurations.length > 0) {
      newFilteredCourses = newFilteredCourses.filter(course =>
        selectedDurations.includes(course.duration)
      );
    }

    // Filter by Mode
    if (selectedModes.length > 0) {
      newFilteredCourses = newFilteredCourses.filter(course =>
        selectedModes.includes(course.mode)
      );
    }
    
    // Filter by Industry Fields (new filter)
    if (selectedIndustries.length > 0) {
        newFilteredCourses = newFilteredCourses.filter(course => 
          course.industryFields.some(field => selectedIndustries.includes(field))
        );
    }

    setFilteredCourses(newFilteredCourses);
  }, [selectedDurations, selectedModes, selectedIndustries]);

  // Function to handle clicking on a course name from the "Top Searches" section
  const handleTopSearchClick = (courseTitle) => {
    // Clear all existing filters
    setSelectedDurations([]);
    setSelectedModes([]);
    setSelectedIndustries([]); // Clear new industry filter
    // Filter the courses based on the clicked title, performing a case-insensitive search
    const filteredByTitle = coursesData.filter(course => course.title.toLowerCase() === courseTitle.toLowerCase());
    setFilteredCourses(filteredByTitle);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedDurations([]);
    setSelectedModes([]);
    setSelectedIndustries([]);
    setFilteredCourses(coursesData);
  };
  
  return (
    <>
      {/* All styles are self-contained within this component */}
      <style>
        {`
          body {
            font-family: 'Inter', sans-serif;
            background-color: #f9fafb;
            margin: 0;
            padding: 0;
            line-height: 1.5;
          }
          .container {
            max-width: 1280px;
            margin-left: auto;
            margin-right: auto;
            padding: 0 1rem;
          }
          .header {
            background-color: #fff;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            padding: 1rem 0;
            position: relative;
          }
          .header-content {
            display: flex;
            align-items: center;
            gap: 1rem;
            overflow-x: auto;
            padding: 0 1rem;
            /* Hide scrollbar for WebKit browsers */
            -ms-overflow-style: none; /* IE and Edge */
            scrollbar-width: none; /* Firefox */
          }
          /* Hide scrollbar for WebKit browsers */
          .header-content::-webkit-scrollbar {
              display: none;
          }
          .top-searches-label {
            font-size: 0.875rem;
            font-weight: 600;
            color: #4b5563;
            white-space: nowrap;
          }
          .top-searches-link {
            padding: 0.25rem 0.75rem;
            font-size: 0.875rem;
            border: 1px solid #d1d5db;
            border-radius: 9999px;
            color: #4b5563;
            white-space: nowrap;
            transition: background-color 0.3s;
            cursor: pointer;
          }
          .top-searches-link:hover {
            background-color: #f3f4f6;
          }
          .mobile-filters-container {
            display: none;
            gap: 0.5rem;
            padding: 0 1rem 1rem;
            justify-content: flex-start;
          }
          @media (max-width: 1023px) {
            .mobile-filters-container {
              display: flex;
            }
          }
          .filter-dropdown-btn {
            background-color: #fff;
            padding: 0.5rem 1rem;
            border: 1px solid #d1d5db;
            border-radius: 9999px;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
          }
          .filter-dropdown-btn:hover {
            background-color: #f3f4f6;
          }
          .filter-dropdown-content {
            display: none;
            position: absolute;
            top: calc(100% + 10px);
            background-color: #fff;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
            border-radius: 0.5rem;
            z-index: 10;
            padding: 1rem;
          }
          .filter-dropdown-content.active {
            display: block;
          }
          .main-content {
            padding-top: 2rem;
            padding-bottom: 2rem;
          }
          .grid-layout {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          @media (min-width: 1024px) {
            .grid-layout {
              grid-template-columns: 1fr 3fr;
            }
          }
          .sidebar-card {
            background-color: #fff;
            padding: 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
            margin-bottom: 1.5rem;
          }
          @media (max-width: 1023px) {
            aside {
              display: none;
            }
          }
          .filter-toggle-btn {
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            width: 100%;
            background: none;
            border: none;
            padding: 0;
          }
          .filter-title {
            font-weight: 700;
            color: #1f2937;
          }
          .arrow-icon {
            transform: rotate(0deg);
            transition: transform 0.3s ease-in-out;
            color: #4b5563;
          }
          .arrow-icon.rotated {
            transform: rotate(180deg);
          }
          .filter-options {
            padding-top: 1rem;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .filter-option-label {
            display: flex;
            align-items: center;
            color: #374151;
            cursor: pointer;
          }
          .checkbox {
            height: 1.25rem;
            width: 1.25rem;
            color: #4f46e5;
            border-radius: 0.25rem;
            cursor: pointer;
          }
          .checkbox-label {
            margin-left: 0.5rem;
            font-size: 0.875rem;
          }
          .course-count {
            font-size: 1.25rem;
            font-weight: 700;
            color: #ef4444;
            margin-bottom: 1.5rem;
          }
          .course-card {
            background-color: #fff;
            padding: 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
            margin-bottom: 1.5rem;
            position: relative;
          }
          .favorite-button {
            position: absolute;
            top: 1rem;
            right: 1rem;
            color: #9ca3af;
            background: none;
            border: none;
            cursor: pointer;
            transition: color 0.3s;
          }
          .favorite-button:hover {
            color: #ef4444;
          }
          .card-content {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          @media (min-width: 768px) {
            .card-content {
              flex-direction: row;
              align-items: flex-start;
            }
          }
          .course-image {
            width: 100%;
            height: 12rem;
            object-fit: cover;
            border-radius: 0.5rem;
          }
          @media (min-width: 768px) {
            .course-image {
              width: 12rem;
              height: 12rem;
            }
          }
          .course-info {
            flex-grow: 1;
          }
          .course-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: #000;
            margin-bottom: 0.5rem;
          }
          .details-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 1rem;
          }
          .detail-box {
            background-color: #f3f4f6;
            padding: 0.75rem;
            border-radius: 0.5rem;
            text-align: center;
          }
          .detail-label {
            font-size: 0.875rem;
            color: #6b7280;
          }
          .detail-value {
            font-weight: 700;
            color: #1f2937;
          }
          .course-description {
            color: #4b5563;
            margin-bottom: 1.5rem;
            font-size: 0.875rem;
          }
          .view-details-btn {
            width: 100%;
            padding: 0.5rem 1.5rem;
            border: 1px solid #ef4444;
            color: #ef4444;
            font-weight: 600;
            border-radius: 0.5rem;
            transition: background-color 0.3s, color 0.3s;
          }
          .view-details-btn:hover {
            background-color: #ef4444;
            color: #fff;
          }
          @media (min-width: 768px) {
            .view-details-btn {
              width: auto;
            }
          }
        `}
      </style>
      
      <header className="header">
        <div className="header-content container">
          <span className="top-searches-label">Top Searches :</span>
          <div className="flex items-center space-x-2">
            {topSearches.map((title, index) => (
              <a 
                key={index}
                className="top-searches-link" 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleTopSearchClick(title);
                }}
              >
                {title}
              </a>
            ))}
          </div>
        </div>
        
        {/* Mobile Filters Dropdown */}
        <div className="mobile-filters-container container">
          {/* Duration Dropdown Button */}
          <div style={{ position: 'relative' }}>
            <button className="filter-dropdown-btn" onClick={() => setIsDurationOpen(!isDurationOpen)}>
              <span>Duration</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`arrow-icon ${isDurationOpen ? 'rotated' : ''}`} 
                style={{ height: '1rem', width: '1rem' }}
              >
                <path
                  fillRule="evenodd"
                  d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className={`filter-dropdown-content ${isDurationOpen ? 'active' : ''}`} style={{ left: 0 }}>
              <div className="filter-options">
                {uniqueDurations.map(duration => (
                  <label key={duration} className="filter-option-label">
                    <input 
                      className="checkbox" 
                      type="checkbox" 
                      value={duration}
                      checked={selectedDurations.includes(duration)}
                      onChange={(e) => handleFilterChange('duration', duration, e.target.checked)}
                    />
                    <span className="checkbox-label">{duration}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          {/* Mode Dropdown Button */}
          <div style={{ position: 'relative' }}>
            <button className="filter-dropdown-btn" onClick={() => setIsModeOpen(!isModeOpen)}>
              <span>Mode</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`h-4 w-4 arrow-icon ${isModeOpen ? 'rotated' : ''}`}
              >
                <path
                  fillRule="evenodd"
                  d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className={`filter-dropdown-content ${isModeOpen ? 'active' : ''}`} style={{ left: 0 }}>
              <div className="filter-options">
                {uniqueModes.map(mode => (
                  <label key={mode} className="filter-option-label">
                    <input 
                      className="checkbox" 
                      type="checkbox" 
                      value={mode}
                      checked={selectedModes.includes(mode)}
                      onChange={(e) => handleFilterChange('mode', mode, e.target.checked)}
                    />
                    <span className="checkbox-label">{mode}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Industry Dropdown Button */}
          <div style={{ position: 'relative' }}>
            <button className="filter-dropdown-btn" onClick={() => setIsIndustryOpen(!isIndustryOpen)}>
              <span>Industry</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className={`h-4 w-4 arrow-icon ${isIndustryOpen ? 'rotated' : ''}`}
              >
                <path
                  fillRule="evenodd"
                  d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <div className={`filter-dropdown-content ${isIndustryOpen ? 'active' : ''}`} style={{ left: 0 }}>
              <div className="filter-options">
                {uniqueIndustries.map(industry => (
                  <label key={industry} className="filter-option-label">
                    <input 
                      className="checkbox" 
                      type="checkbox" 
                      value={industry}
                      checked={selectedIndustries.includes(industry)}
                      onChange={(e) => handleFilterChange('industry', industry, e.target.checked)}
                    />
                    <span className="checkbox-label">{industry}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="main-content container">
        <div className="grid-layout">
          <aside>
            {/* DURATION Filter Card (Desktop only) */}
            <div className="sidebar-card">
              <button className="filter-toggle-btn" onClick={() => setIsDurationOpen(!isDurationOpen)}>
                <h3 className="filter-title">DURATION</h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`h-4 w-4 arrow-icon ${isDurationOpen ? 'rotated' : ''}`}
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isDurationOpen && (
                <div className="filter-options">
                  {uniqueDurations.map(duration => (
                    <label key={duration} className="filter-option-label">
                      <input 
                        className="checkbox" 
                        type="checkbox" 
                        value={duration}
                        checked={selectedDurations.includes(duration)}
                        onChange={(e) => handleFilterChange('duration', duration, e.target.checked)}
                      />
                      <span className="checkbox-label">{duration}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            {/* MODE Filter Card (Desktop only) */}
            <div className="sidebar-card">
              <button className="filter-toggle-btn" onClick={() => setIsModeOpen(!isModeOpen)}>
                <h3 className="filter-title">MODE</h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`h-4 w-4 arrow-icon ${isModeOpen ? 'rotated' : ''}`}
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isModeOpen && (
                <div className="filter-options">
                  {uniqueModes.map(mode => (
                    <label key={mode} className="filter-option-label">
                      <input 
                        className="checkbox" 
                        type="checkbox" 
                        value={mode}
                        checked={selectedModes.includes(mode)}
                        onChange={(e) => handleFilterChange('mode', mode, e.target.checked)}
                      />
                      <span className="checkbox-label">{mode}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* INDUSTRY FILTER (Desktop Only) */}
            <div className="sidebar-card">
              <button className="filter-toggle-btn" onClick={() => setIsIndustryOpen(!isIndustryOpen)}>
                <h3 className="filter-title">INDUSTRY</h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`h-4 w-4 arrow-icon ${isIndustryOpen ? 'rotated' : ''}`}
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 01-1.06 0l-7.5-7.5a.75.75 0 011.06-1.06L12 14.69l6.97-6.97a.75.75 0 111.06 1.06l-7.5 7.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isIndustryOpen && (
                <div className="filter-options">
                  {uniqueIndustries.map(industry => (
                    <label key={industry} className="filter-option-label">
                      <input 
                        className="checkbox" 
                        type="checkbox" 
                        value={industry}
                        checked={selectedIndustries.includes(industry)}
                        onChange={(e) => handleFilterChange('industry', industry, e.target.checked)}
                      />
                      <span className="checkbox-label">{industry}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="sidebar-card">
              <button 
                className="view-details-btn" 
                onClick={handleClearFilters}
                style={{ width: '100%', borderColor: '#4f46e5', color: '#4f46e5' }}
              >
                Clear Filters
              </button>
            </div>
          </aside>
          
          <div>
            <h2 className="course-count">Total {filteredCourses.length} Courses</h2>
            
            {/* Dynamic Course Cards */}
            {filteredCourses.length > 0 ? (
              filteredCourses.map(course => (
                <div key={course.id} className="course-card">
                  <button className="favorite-button">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                  </button>
                  <div className="card-content">
                    <img
                      alt={course.title}
                      className="course-image"
                      src={course.image}
                    />
                    <div className="course-info">
                      <h3 className="course-title">{course.title}</h3>
                      <div className="details-grid">
                        <div className="detail-box">
                          <p className="detail-label">Average Duration</p>
                          <p className="detail-value">{course.duration}</p>
                        </div>
                        <div className="detail-box">
                          <p className="detail-label">Average Fees</p>
                          <p className="detail-value">{course.fees}</p>
                        </div>
                      </div>
                      <p className="course-description">
                        {course.description}
                      </p>
                      <button className="view-details-btn">View Details</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>No courses available.</p>
                <p style={{ color: '#9ca3af' }}>Try clearing the filters or selecting another option.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default Courses;
