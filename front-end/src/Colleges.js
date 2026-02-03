import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Colleges.css';
import lsr from './lsr.jpg';
import ihm from './ihm1.jpg';
import a_ from './a++.png'

function Colleges() {
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Initial state for degree options (from user's original code)
    const [degreeOptions, setDegreeOptions] = useState([
        { id: 'btech', name: 'B.Tech (Bachelor of Technology)', count: 0, checked: false }, // Counts will be updated dynamically
        { id: 'mcom', name: 'M.Com (Master of Commerce)', count: 0, checked: false },
        { id: 'barch', name: 'B.Arch. (Bachelor of Architecture)', count: 0, checked: false },
        { id: 'march', name: 'M.Arch. (Master of Architecture)', count: 0, checked: false },
        { id: 'phd', name: 'Ph.D. (Doctor of Philosophy)', count: 0, checked: false },
        { id: 'mds', name: 'M.D.S. (Master of Dental Surgery)', count: 0, checked: false },
        { id: 'mba', name: 'MBA (Master of Business Administration)', count: 0, checked: false },
        { id: 'bsc', name: 'B.Sc. (Bachelor of Science)', count: 0, checked: false },
        { id: 'msc', name: 'M.Sc. (Master of Science)', count: 0, checked: false },
        { id: 'bba', name: 'BBA (Bachelor of Business Administration)', count: 0, checked: false },
    ]);

    // Colleges data - Modified to include 'degreesOffered' for filtering by degree
    // and ensuring 'exams' is an array for easier filtering.
    // Added 'website' property to each college object
    const [colleges, setColleges] = useState([
        {
            id: 1,
            name: 'Institute of Hotel Management (IHM), Mumbai',
            location: 'Mumbai, Maharashtra',
            type: 'Government',
            instituteType: 'Hotel Management Institute',
            fees: '20,000 - 3,18,000',
            accreditation: 'NCHMCT',
            avgPackage: '1.5 Lacs',
            exams: ['NCHMCT JEE'],
            description: 'Institute of Hotel Management (IHM), Mumbai is a premier institute for hospitality education in India. Established in 1954, it offers various courses in hotel management.',
            shortlisted: 1268,
            rating: 4.2,
            reviews: 50,
            imageUrl: ihm,
            facilities: ['Library', 'Labs', 'Cafeteria', 'Sports', 'Auditorium'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '80,000 - 1,20,000 per year',
                capacity: 'Limited',
                amenities: ['Wi-Fi', 'Mess', 'Laundry', 'Gym']
            },
            degreesOffered: ['B.Sc. (Bachelor of Science)', 'M.Sc. (Master of Science)'],
            website: 'https://www.ihmctan.edu/' // Example website
        },
        {
            id: 2,
            name: 'Lady Shri Ram College for Women (LSR)',
            location: 'New Delhi, Delhi',
            type: 'Public',
            instituteType: 'Arts, Commerce & Science College',
            fees: '3,300 - 67,140',
            accreditation: 'UGC',
            avgPackage: '6.3 Lacs',
            exams: ['CUET'],
            description: 'Lady Shri Ram College for Women is a highly esteemed public college located in New Delhi, known for its academic excellence in arts, commerce, and science disciplines. Established in 1956.',
            shortlisted: 5000,
            rating: 4.8,
            reviews: 250,
            imageUrl: lsr,
            facilities: ['Library', 'Labs', 'Sports Complex', 'Auditorium', 'Medical Facilities', 'Counselling'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '70,000 - 1,00,000 per year',
                capacity: 'Moderate',
                amenities: ['Wi-Fi', 'Mess', 'Common Room']
            },
            degreesOffered: ['B.Sc. (Bachelor of Science)', 'M.Com (Master of Commerce)', 'Ph.D. (Doctor of Philosophy)', 'BBA (Bachelor of Business Administration)'],
            website: 'https://www.lsr.edu.in/' // Example website
        },
        {
            id: 3,
            name: 'Indian Institute of Technology Bombay (IIT Bombay)',
            location: 'Mumbai, Maharashtra',
            type: 'Public',
            instituteType: 'Engineering & Research Institute',
            fees: '2,00,000 - 10,00,000',
            accreditation: 'AICTE, UGC',
            avgPackage: '20 Lacs - 40 Lacs',
            exams: ['JEE Advanced', 'GATE'],
            description: 'IIT Bombay is one of the most prestigious engineering and research institutions in India, established in 1958. It offers a wide range of undergraduate and postgraduate programs.',
            shortlisted: 8500,
            rating: 4.9,
            reviews: 1500,
            imageUrl: 'https://placehold.co/150x100/ADD8E6/000000?text=IIT+B', // Placeholder
            facilities: ['Library', 'Advanced Labs', 'Sports Complex', 'Research Centers', 'Incubation Centers', 'Hostels', 'Medical Center', 'Shopping Complex'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '40,000 - 80,000 per year',
                capacity: 'Large',
                amenities: ['Wi-Fi', 'Mess', 'Gym', 'Sports Facilities', 'Common Rooms']
            },
            degreesOffered: ['B.Tech (Bachelor of Technology)', 'M.Tech (Master of Technology)', 'Ph.D. (Doctor of Philosophy)', 'B.Sc. (Bachelor of Science)'],
            website: 'https://www.iitb.ac.in/' // Example website
        },
        {
            id: 4,
            name: 'Loyola College, Chennai',
            location: 'Chennai, Tamil Nadu',
            type: 'Private (Autonomous)',
            instituteType: 'Arts, Science & Commerce College',
            fees: '50,000 - 2,50,000',
            accreditation: 'NAAC A++',
            avgPackage: '4 Lacs - 8 Lacs',
            exams: ['Merit-based', 'College Entrance'],
            description: 'Loyola College, established in 1925, is a prominent private autonomous institution in Chennai, known for its arts, science, and commerce programs.',
            shortlisted: 3200,
            rating: 4.6,
            reviews: 700,
            imageUrl: 'https://placehold.co/150x100/90EE90/000000?text=Loyola', // Placeholder
            facilities: ['Library', 'Labs', 'Sports Ground', 'Cafeteria', 'Chapel', 'Auditorium'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '60,000 - 90,000 per year',
                capacity: 'Moderate',
                amenities: ['Wi-Fi', 'Mess', 'Study Rooms']
            },
            degreesOffered: ['B.Sc. (Bachelor of Science)', 'BBA (Bachelor of Business Administration)', 'M.Com (Master of Commerce)'],
            website: 'https://www.loyolacollege.edu/' // Example website
        },
        {
            id: 5,
            name: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
            location: 'New Delhi, Delhi',
            type: 'Government',
            instituteType: 'Medical Research University & Hospital',
            fees: '5,000 - 50,000',
            accreditation: 'MCI (Medical Council of India)',
            avgPackage: '10 Lacs - 25 Lacs',
            exams: ['NEET UG', 'INI-CET'],
            description: 'AIIMS New Delhi is a world-renowned public medical research university and hospital, established in 1956. It is a leading institution for medical education and patient care.',
            shortlisted: 7000,
            rating: 4.9,
            reviews: 1200,
            imageUrl: 'https://placehold.co/150x100/FFB6C1/000000?text=AIIMS', // Placeholder
            facilities: ['Hospital', 'Advanced Medical Labs', 'Research Facilities', 'Library', 'Hostels', 'Sports Complex', 'Auditorium'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '10,000 - 30,000 per year',
                capacity: 'Large',
                amenities: ['Wi-Fi', 'Mess', 'Study Areas']
            },
            degreesOffered: ['M.D.S. (Master of Dental Surgery)', 'Ph.D. (Doctor of Philosophy)'],
            website: 'https://www.aiims.edu/' // Example website
        },
        {
            id: 6,
            name: 'SRM Institute of Science and Technology (SRMIST)',
            location: 'Chennai, Tamil Nadu',
            type: 'Private (Deemed University)',
            instituteType: 'Multidisciplinary University',
            fees: '2,50,000 - 15,00,000',
            accreditation: 'NAAC A++',
            avgPackage: '4.5 Lacs - 12 Lacs',
            exams: ['SRMJEEE', 'JEE Main'],
            description: 'SRMIST is a deemed university in Chennai, known for its diverse range of engineering, medical, and management programs. It boasts a large campus and modern facilities.',
            shortlisted: 6000,
            rating: 4.3,
            reviews: 900,
            imageUrl: 'https://placehold.co/150x100/DDA0DD/000000?text=SRMIST', // Placeholder
            facilities: ['Extensive Labs', 'Multiple Libraries', 'Sports Facilities (Indoor & Outdoor)', 'Auditoriums', 'Hospital', 'Transport', 'Food Courts'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '80,000 - 1,80,000 per year',
                capacity: 'Very Large',
                amenities: ['Wi-Fi', 'Mess', 'Gym', 'Laundry', 'Common Room', 'Shuttle Service']
            },
            degreesOffered: ['B.Tech (Bachelor of Technology)', 'MBA (Master of Business Administration)', 'M.Sc. (Master of Science)'],
            website: 'https://www.srmist.edu.in/' // Example website
        },
        {
            id: 7,
            name: 'Indian Institute of Management Bangalore (IIMB)',
            location: 'Bengaluru, Karnataka',
            type: 'Public',
            instituteType: 'Business School',
            fees: '20,00,000 - 30,00,000',
            accreditation: 'AMBA, EQUIS, AACSB',
            avgPackage: '25 Lacs - 40 Lacs',
            exams: ['CAT', 'GMAT'],
            description: 'IIM Bangalore is one of the top management schools in Asia, established in 1973. It is renowned for its postgraduate, executive, and doctoral programs in management.',
            shortlisted: 4500,
            rating: 4.9,
            reviews: 800,
            imageUrl: 'https://placehold.co/150x100/87CEEB/000000?text=IIMB', // Placeholder
            facilities: ['State-of-the-art Classrooms', 'Auditoriums', 'Library', 'Sports Facilities', 'Hostels', 'Executive Residences'],
            hostel: {
                available: true,
                genderSeparate: false,
                fees: '1,50,000 - 3,00,000 per year',
                capacity: 'Large',
                amenities: ['Wi-Fi', 'Mess', 'Gym', 'Common Lounges']
            },
            degreesOffered: ['MBA (Master of Business Administration)', 'Ph.D. (Doctor of Philosophy)'],
            website: 'https://www.iimb.ac.in/' // Example website
        },
        {
            id: 8,
            name: 'Symbiosis International (Deemed University) (SIU)',
            location: 'Pune, Maharashtra',
            type: 'Private (Deemed University)',
            instituteType: 'Multidisciplinary University',
            fees: '1,50,000 - 10,00,000',
            accreditation: 'UGC, NAAC A++',
            avgPackage: '6 Lacs - 15 Lacs',
            exams: ['SET', 'SNAP', 'XAT', 'NMAT'],
            description: 'Symbiosis International (Deemed University) is a multidisciplinary university in Pune, offering programs across various fields including management, law, and liberal arts.',
            shortlisted: 5500,
            rating: 4.5,
            reviews: 1000,
            imageUrl: 'https://placehold.co/150x100/F08080/000000?text=SIU', // Placeholder
            facilities: ['Modern Campuses', 'Libraries', 'Labs', 'Sports Facilities', 'Auditoriums', 'Student Clubs', 'Healthcare'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '90,000 - 2,00,000 per year',
                capacity: 'Large',
                amenities: ['Wi-Fi', 'Mess', 'Gym', 'Laundry', 'Recreation Rooms']
            },
            degreesOffered: ['BBA (Bachelor of Business Administration)', 'MBA (Master of Business Administration)', 'B.Sc. (Bachelor of Science)'],
            website: 'https://www.siu.edu.in/' // Example website
        },
        {
            id: 9,
            name: 'Jawaharlal Nehru University (JNU)',
            location: 'New Delhi, Delhi',
            type: 'Public',
            instituteType: 'Central University',
            fees: '500 - 50,000',
            accreditation: 'UGC, NAAC A++',
            avgPackage: '3 Lacs - 8 Lacs',
            exams: ['JNUEE', 'CUET PG'],
            description: 'Jawaharlal Nehru University is a public central university in New Delhi, renowned for its focus on social sciences, humanities, and international studies. Established in 1969.',
            shortlisted: 2800,
            rating: 4.7,
            reviews: 600,
            imageUrl: 'https://placehold.co/150x100/8FBC8F/000000?text=JNU', // Placeholder
            facilities: ['Extensive Library', 'Research Centers', 'Sports Facilities', 'Hostels', 'Health Center', 'Canteens'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '5,000 - 15,000 per year',
                capacity: 'Large',
                amenities: ['Wi-Fi', 'Mess', 'Common Rooms', 'Reading Rooms']
            },
            degreesOffered: ['Ph.D. (Doctor of Philosophy)', 'M.Sc. (Master of Science)'],
            website: 'https://www.jnu.ac.in/' // Example website
        },
        {
            id: 10,
            name: 'Manipal Academy of Higher Education (MAHE)',
            location: 'Manipal, Karnataka',
            type: 'Private (Deemed University)',
            instituteType: 'Deemed University (Health Sciences, Engineering, etc.)',
            fees: '1,00,000 - 20,00,000',
            accreditation: 'UGC, NAAC A++',
            avgPackage: '5 Lacs - 15 Lacs',
            exams: ['MET', 'NEET UG', 'NEET PG'],
            description: 'MAHE is a prominent deemed university known for its strong programs in medicine, engineering, and various other disciplines. It is a large, vibrant campus town.',
            shortlisted: 7500,
            rating: 4.4,
            reviews: 1100,
            imageUrl: 'https://placehold.co/150x100/B0E0E6/000000?text=MAHE', // Placeholder
            facilities: ['Advanced Labs', 'Simulation Centers', 'Libraries', 'Sports Complexes', 'Hospital', 'Student Plazas', 'Transport'],
            hostel: {
                available: true,
                genderSeparate: true,
                fees: '70,000 - 2,50,000 per year',
                capacity: 'Very Large',
                amenities: ['Wi-Fi', 'Mess', 'Gym', 'Laundry', 'Recreation Rooms', 'Study Lounges']
            },
            degreesOffered: ['B.Tech (Bachelor of Technology)', 'M.D.S. (Master of Dental Surgery)', 'B.Sc. (Bachelor of Science)'],
            website: 'https://manipal.edu/' // Example website
        }
    ]);

    // States for selected filters
    const [selectedDegreeIds, setSelectedDegreeIds] = useState([]);
    const [selectedStates, setSelectedStates] = useState([]);
    const [selectedCities, setSelectedCities] = useState([]);
    const [selectedInstituteTypes, setSelectedInstituteTypes] = useState([]);
    const [selectedExams, setSelectedExams] = useState([]);
    const [hostelAvailable, setHostelAvailable] = useState(false);
    const [selectedFacilities, setSelectedFacilities] = useState([]);

    // States for search terms within filter sections
    const [degreeSearchTerm, setDegreeSearchTerm] = useState('');
    const [stateSearchTerm, setStateSearchTerm] = useState('');
    const [citySearchTerm, setCitySearchTerm] = useState('');
    const [instituteTypeSearchTerm, setInstituteTypeSearchTerm] = useState('');
    const [examSearchTerm, setExamSearchTerm] = useState('');
    const [facilitySearchTerm, setFacilitySearchTerm] = useState('');

    // Helper to extract unique options and their counts from colleges data
    const getUniqueAndCountOptions = (data, keyExtractor) => {
        const counts = {};
        data.forEach(item => {
            const values = keyExtractor(item);
            if (Array.isArray(values)) {
                values.forEach(val => {
                    if (val) counts[val] = (counts[val] || 0) + 1;
                });
            } else if (values) {
                counts[values] = (counts[values] || 0) + 1;
            }
        });
        return Object.keys(counts).map(name => ({ id: name.toLowerCase().replace(/[^a-z0-9]/g, ''), name, count: counts[name] }));
    };

    // Derived filter options with counts
    const allStates = useMemo(() => getUniqueAndCountOptions(colleges, (college) => college.location.split(',')[1]?.trim()), [colleges]);
    const allCities = useMemo(() => getUniqueAndCountOptions(colleges, (college) => college.location.split(',')[0]?.trim()), [colleges]);
    const allInstituteTypes = useMemo(() => getUniqueAndCountOptions(colleges, (college) => college.instituteType), [colleges]);
    const allExams = useMemo(() => getUniqueAndCountOptions(colleges, (college) => college.exams), [colleges]);
    const allFacilities = useMemo(() => getUniqueAndCountOptions(colleges, (college) => college.facilities), [colleges]);

    // Update degreeOptions with correct counts based on colleges data
    useMemo(() => {
        const updatedDegreeOptions = degreeOptions.map(degree => {
            let count = 0;
            colleges.forEach(college => {
                if (college.degreesOffered && college.degreesOffered.includes(degree.name)) {
                    count++;
                }
            });
            return { ...degree, count };
        });
        setDegreeOptions(updatedDegreeOptions);
    }, [colleges]); // Recalculate when colleges data changes

    // Generic handler for filter checkbox changes
    const handleFilterChange = (filterType, id) => {
        const setters = {
            degree: setSelectedDegreeIds,
            state: setSelectedStates,
            city: setSelectedCities,
            instituteType: setSelectedInstituteTypes,
            exam: setSelectedExams,
            facility: setSelectedFacilities,
        };
        setters[filterType](prev => {
            if (prev.includes(id)) {
                return prev.filter(item => item !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    // Filtered colleges based on all active filters
    const filteredColleges = useMemo(() => {
        return colleges.filter(college => {
            // Degree filter
            const isDegreeMatch = selectedDegreeIds.length === 0 || selectedDegreeIds.some(degreeId => {
                const degreeName = degreeOptions.find(opt => opt.id === degreeId)?.name;
                return college.degreesOffered && college.degreesOffered.includes(degreeName);
            });

            // State filter
            const isStateMatch = selectedStates.length === 0 || selectedStates.some(selectedStateId => {
                const collegeStatePart = college.location.split(',')[1]?.trim(); // e.g., "Maharashtra"
                const selectedStateName = allStates.find(s => s.id === selectedStateId)?.name; // e.g., "Maharashtra"
                return collegeStatePart && selectedStateName && collegeStatePart === selectedStateName;
            });

            // City filter
            const isCityMatch = selectedCities.length === 0 || selectedCities.some(selectedCityId => {
                const collegeCityPart = college.location.split(',')[0]?.trim(); // e.g., "Mumbai"
                const selectedCityName = allCities.find(c => c.id === selectedCityId)?.name; // e.g., "Mumbai"
                return collegeCityPart && selectedCityName && collegeCityPart === selectedCityName;
            });

            // Institute Type filter
            const isInstituteTypeMatch = selectedInstituteTypes.length === 0 || selectedInstituteTypes.includes(college.instituteType.toLowerCase().replace(/[^a-z0-9]/g, ''));

            // Exam filter
            const isExamMatch = selectedExams.length === 0 || selectedExams.some(selectedExamId => {
                const selectedExamName = allExams.find(e => e.id === selectedExamId)?.name;
                return college.exams.includes(selectedExamName);
            });

            // Hostel filter
            const isHostelMatch = !hostelAvailable || (hostelAvailable && college.hostel?.available);

            // Facilities filter
            const isFacilityMatch = selectedFacilities.length === 0 || selectedFacilities.every(selectedFacilityId => {
                const selectedFacilityName = allFacilities.find(f => f.id === selectedFacilityId)?.name;
                return college.facilities.includes(selectedFacilityName);
            });

            return isDegreeMatch && isStateMatch && isCityMatch && isInstituteTypeMatch && isExamMatch && isHostelMatch && isFacilityMatch;
        });
    }, [
        colleges,
        selectedDegreeIds,
        selectedStates,
        selectedCities,
        selectedInstituteTypes,
        selectedExams,
        hostelAvailable,
        selectedFacilities,
        degreeOptions, // Include degreeOptions in dependency array as its names are used
        allStates, // Added to dependency array for state filter logic
        allCities, // Added to dependency array for city filter logic
        allExams, // Added to dependency array for exam filter logic
        allFacilities // Added to dependency array for facilities filter logic
    ]);

    const handleSignupClick = () => {
        navigate("/signup");
        setIsMobileMenuOpen(false);
    };

    const handleLoginClick = () => {
        navigate("/login");
        setIsMobileMenuOpen(false);
    };
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(prev => !prev);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    // Function to handle "Apply now" button click
    const handleApplyNowClick = (websiteUrl) => {
        if (websiteUrl) {
            window.open(websiteUrl, '_blank'); // Open in a new tab
        } else {
            console.warn("No website URL provided for this college.");
            // Optionally, you could show a message to the user here
        }
    };

    // State for filter section open/close (from user's original code)
    const [isDegreeFilterOpen, setIsDegreeFilterOpen] = useState(true);
    const [isStateFilterOpen, setIsStateFilterOpen] = useState(true);
    const [isCityFilterOpen, setIsCityFilterOpen] = useState(true); // New
    const [isInstituteTypeFilterOpen, setIsInstituteTypeFilterOpen] = useState(true); // New
    const [isExamFilterOpen, setIsExamFilterOpen] = useState(true); // New
    const [isHostelFilterOpen, setIsHostelFilterOpen] = useState(true); // New
    const [isFacilitiesFilterOpen, setIsFacilitiesFilterOpen] = useState(true); // New

    // Toggle functions for filter sections
    const toggleDegreeFilter = () => setIsDegreeFilterOpen(!isDegreeFilterOpen);
    const toggleStateFilter = () => setIsStateFilterOpen(!isStateFilterOpen);
    const toggleCityFilter = () => setIsCityFilterOpen(!isCityFilterOpen);
    const toggleInstituteTypeFilter = () => setIsInstituteTypeFilterOpen(!isInstituteTypeFilterOpen);
    const toggleExamFilter = () => setIsExamFilterOpen(!isExamFilterOpen);
    const toggleHostelFilter = () => setIsHostelFilterOpen(!isHostelFilterOpen);
    const toggleFacilitiesFilter = () => setIsFacilitiesFilterOpen(!isFacilitiesFilterOpen);


    return (
        <div className='app-container4'>
            <nav className="navbar4">
                <div className="navbarBrand4">EasyApply</div>
                <div className="navbarLinks4">
                    <Link to="/about" className="navbarLinkAbout4">About</Link>
                    <Link to="/contact" className="navbarLinkContact4">Contact</Link>
                    <Link to="/contact" className="navbarLinkContact4">Wishlist ❤️</Link>
                    <div className="mobileMenuButton4" onClick={toggleMobileMenu}>
                        {/* Removed MdMenu icon as per request */}
                    </div>
                </div>
            </nav>

            {isMobileMenuOpen && (
                <div className="mobile-menu-overlay" onClick={closeMobileMenu}>
                    <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-menu-btn" onClick={closeMobileMenu}>&times;</button>
                        <Link to="/about" className="mobile-navbar-link" onClick={closeMobileMenu}>About</Link>
                        <a className="mobile-navbar-link" onClick={handleSignupClick}>Sign up</a>
                        <a className="mobile-navbar-link" onClick={handleLoginClick}>Login</a>
                        <Link to="/contact" className="mobile-navbar-link" onClick={closeMobileMenu}>Contact</Link>
                    </div>
                </div>
            )}

            <div className='main5'>
                <div className='filters5'>
                    {/* Degree Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleDegreeFilter}>
                            📜Degree <span className={`arrow-icon5 ${isDegreeFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isDegreeFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={degreeSearchTerm}
                                        onChange={(e) => setDegreeSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {degreeOptions
                                        .filter(degree => degree.name.toLowerCase().includes(degreeSearchTerm.toLowerCase()))
                                        .map(degree => (
                                            <label key={degree.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedDegreeIds.includes(degree.id)}
                                                    onChange={() => handleFilterChange('degree', degree.id)}
                                                />
                                                <span className="option-text5">{degree.name}</span>
                                                <span className="option-count5">({degree.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* State Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleStateFilter}>
                            📍State <span className={`arrow-icon5 ${isStateFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isStateFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={stateSearchTerm}
                                        onChange={(e) => setStateSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {allStates
                                        .filter(state => state.name.toLowerCase().includes(stateSearchTerm.toLowerCase()))
                                        .map(state => (
                                            <label key={state.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedStates.includes(state.id)}
                                                    onChange={() => handleFilterChange('state', state.id)}
                                                />
                                                <span className="option-text5">{state.name}</span>
                                                <span className="option-count5">({state.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* City Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleCityFilter}>
                            🏙️City <span className={`arrow-icon5 ${isCityFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isCityFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={citySearchTerm}
                                        onChange={(e) => setCitySearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {allCities
                                        .filter(city => city.name.toLowerCase().includes(citySearchTerm.toLowerCase()))
                                        .map(city => (
                                            <label key={city.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedCities.includes(city.id)}
                                                    onChange={() => handleFilterChange('city', city.id)}
                                                />
                                                <span className="option-text5">{city.name}</span>
                                                <span className="option-count5">({city.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Institute Type Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleInstituteTypeFilter}>
                            🏛️Institute Type <span className={`arrow-icon5 ${isInstituteTypeFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isInstituteTypeFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={instituteTypeSearchTerm}
                                        onChange={(e) => setInstituteTypeSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {allInstituteTypes
                                        .filter(type => type.name.toLowerCase().includes(instituteTypeSearchTerm.toLowerCase()))
                                        .map(type => (
                                            <label key={type.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedInstituteTypes.includes(type.id)}
                                                    onChange={() => handleFilterChange('instituteType', type.id)}
                                                />
                                                <span className="option-text5">{type.name}</span>
                                                <span className="option-count5">({type.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Exam Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleExamFilter}>
                            📝Exam <span className={`arrow-icon5 ${isExamFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isExamFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={examSearchTerm}
                                        onChange={(e) => setExamSearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {allExams
                                        .filter(exam => exam.name.toLowerCase().includes(examSearchTerm.toLowerCase()))
                                        .map(exam => (
                                            <label key={exam.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedExams.includes(exam.id)}
                                                    onChange={() => handleFilterChange('exam', exam.id)}
                                                />
                                                <span className="option-text5">{exam.name}</span>
                                                <span className="option-count5">({exam.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Hostel Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleHostelFilter}>
                            🛋️Hostel <span className={`arrow-icon5 ${isHostelFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isHostelFilterOpen && (
                            <div className='options-list5'>
                                <label className="option-item5">
                                    <input
                                        type="checkbox"
                                        className="option-checkbox5"
                                        checked={hostelAvailable}
                                        onChange={(e) => setHostelAvailable(e.target.checked)}
                                    />
                                    <span className="option-text5">Available</span>
                                </label>
                            </div>
                        )}
                    </div>

                    {/* Facilities Filter */}
                    <div className='filter-section5'>
                        <div className="section-header5" onClick={toggleFacilitiesFilter}>
                            🖥️Facilities <span className={`arrow-icon5 ${isFacilitiesFilterOpen ? 'open' : ''}`}>&#9660;</span>
                        </div>
                        {isFacilitiesFilterOpen && (
                            <>
                                <div className="search-box5">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        value={facilitySearchTerm}
                                        onChange={(e) => setFacilitySearchTerm(e.target.value)}
                                    />
                                </div>
                                <div className='options-list5'>
                                    {allFacilities
                                        .filter(facility => facility.name.toLowerCase().includes(facilitySearchTerm.toLowerCase()))
                                        .map(facility => (
                                            <label key={facility.id} className="option-item5">
                                                <input
                                                    type="checkbox"
                                                    className="option-checkbox5"
                                                    checked={selectedFacilities.includes(facility.id)}
                                                    onChange={() => handleFilterChange('facility', facility.id)}
                                                />
                                                <span className="option-text5">{facility.name}</span>
                                                <span className="option-count5">({facility.count})</span>
                                            </label>
                                        ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* College List Section */}
                <div className='college-list5'>
                    {filteredColleges.length > 0 ? (
                        filteredColleges.map(college => (
                            <div key={college.id} className='college-card5'>
                                {/* New wrapper for image and button */}
                                <div className='college-image-and-button-wrapper'>
                                    <div className='college-image5'>
                                        <img src={college.imageUrl} alt={college.name} />
                                    </div>
                                    {/* Apply now button moved here, with onClick handler */}
                                    
                                </div>

                                <div className='college-details5'>
                                    <div>
                                        <div>
                                    <h3>{college.name}</h3>
                                    <div className='college-meta5'>
                                        <span>{college.location}</span> | <span>{college.type}</span>
                                    </div>
                                    </div>
                                    </div>
                                    <div className='college-info5'>
                                        <div className='info-item5'>
                                            <strong>Fees:</strong> {college.fees}
                                        </div>
                                        <div className='info-item5'>
                                            <strong>Accreditation:</strong> {college.accreditation}
                                        </div>
                                        <div className='info-item5'>
                                            <strong>Avg Package:</strong> {college.avgPackage}
                                        </div>
                                        <div className='info-item5'>
                                            <strong>Exams:</strong> {college.exams.join(', ')}
                                        </div>
                                    </div>
                                    <p className='college-description5'>
                                        {college.description} <a href='#'>Read More</a>
                                    </p>
                                    <div className='components3'>
                                        <div className='component33'>
                                    {college.shortlisted && (
                                        <div className='shortlisted-info5'>
                                            Shortlisted by {college.shortlisted}+ students
                                        </div>
                                    )}
                                    {college.rating && (
                                        <div className='rating-info5'>
                                            <span>{college.rating} &#9733;</span> ({college.reviews} Reviews)
                                            {college.rating >= 4.0 && (
                                                <span className="naac-accreditation5">
                                                    <img className='naac-logo5' src={a_} alt="NAAC A+" />
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    </div>
                                    <div>
                                    <button
                                        className='get-counselling-btn5'
                                        onClick={() => handleApplyNowClick(college.website)}
                                    >
                                        Apply now
                                    </button>
                                    </div>
                                    </div>
                                </div>
                                
                                <div className='college-actions-right5'>
                                    <span className='heart-icon5'>&#9825;</span>
                                    <span className='compare-icon5'>&#x21c4;</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="no-colleges-found">No colleges found matching your filters.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Colleges;
