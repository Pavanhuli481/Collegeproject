// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get form elements
    const searchForm = document.getElementById('searchForm');
    const clearBtn = document.getElementById('clearBtn');
    const rollNumberInput = document.getElementById('rollNumber');
    const examSystemSelect = document.getElementById('examSystem');
    const semesterSelect = document.getElementById('semester');

    // Valid roll number
    const VALID_ROLL_NUMBER = '00170829027113';

    // Handle form submission
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const rollNumber = rollNumberInput.value.trim();
        const examSystem = examSystemSelect.value;
        const semester = semesterSelect.value;

        // Reset error styling
        rollNumberInput.classList.remove('error');

        // Validate required fields
        if (!rollNumber) {
            alert('Please enter Roll Number/Registration Number');
            rollNumberInput.focus();
            return;
        }

        // Validate roll number
        if (rollNumber !== VALID_ROLL_NUMBER) {
            rollNumberInput.classList.add('error');
            alert('Invalid Registration/Roll Number\n\nPlease enter a valid roll number.');
            rollNumberInput.focus();
            return;
        }

        if (!examSystem) {
            alert('Please select Exam System');
            examSystemSelect.focus();
            return;
        }

        if (!semester) {
            alert('Please select Semester');
            semesterSelect.focus();
            return;
        }

        // If validation passes, redirect to results page
        console.log('Form submitted with values:');
        console.log('Roll Number:', rollNumber);
        console.log('Exam System:', examSystem);
        console.log('Semester:', semester);

        // Store data in sessionStorage to pass to results page
        sessionStorage.setItem('rollNumber', rollNumber);
        sessionStorage.setItem('examSystem', examSystem);
        sessionStorage.setItem('semester', semester);

        // Redirect to results page
        window.location.href = 'results.html?semester=' + semester;
    });

    // Handle clear button
    clearBtn.addEventListener('click', function() {
        // Reset form
        searchForm.reset();
        
        // Remove error styling
        rollNumberInput.classList.remove('error');
        
        // Focus on first input
        rollNumberInput.focus();
        
        console.log('Form cleared');
    });

    // Remove error styling on input change
    rollNumberInput.addEventListener('input', function() {
        this.classList.remove('error');
    });

    // Navigation item click handlers
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(function(item) {
        item.addEventListener('click', function() {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            console.log('Navigated to:', this.textContent);
            // Add your navigation logic here
        });
    });

    // Header link handlers (optional)
    const headerLinks = document.querySelectorAll('.header-links-top a, .header-links-bottom a');
    headerLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Clicked:', this.textContent);
            // Add your link handling logic here
        });
    });

});

// Optional: Function to submit search request (you can implement this with your backend)
function submitSearchRequest(rollNumber, examSystem, annualYear) {
    // Example AJAX request structure
    /*
    fetch('/api/search-marksheet', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            rollNumber: rollNumber,
            examSystem: examSystem,
            annualYear: annualYear
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        // Handle success response
        displayResults(data);
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('An error occurred while searching. Please try again.');
    });
    */
}

// Optional: Function to display search results
function displayResults(data) {
    // Implement result display logic here
    console.log('Displaying results:', data);
}