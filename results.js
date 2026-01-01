// Results data for different semesters
const semesterData = {
    '1': {
        rollNumber: '00170829027113',
        traineeName: 'ANIKET SHRIMANT UNNIJADI',
        academicSession: 'Aug 2017 (Semester 1)',
        tradeName: 'Electrician',
        examSession: 'Jan 2018',
        itiCode: 'PU29000103',
        itiName: 'Adarsh Educational Trust PROF.P.S.CHOUDARY I..T.I Kalaburagi',
        overallResult: 'Pass',
        resultDate: '01-May-2018',
        papers: [
            {
                paper: 'Paper-I',
                paperMaxMarks: 220,
                paperMinMarks: 88,
                totalMarksSecured: 92,
                subjects: [
                    { name: 'Part-A Trade Theory', maxMarks: 150, minMarks: 37.5, marksSecured: 57 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 17 },
                    { name: 'Part-B Employability Skills', maxMarks: 50, minMarks: 12.5, marksSecured: 18 }
                ]
            },
            {
                paper: 'Paper-II',
                paperMaxMarks: 180,
                paperMinMarks: 72,
                totalMarksSecured: 88,
                subjects: [
                    { name: 'Part-A Workshop Calculation & Science', maxMarks: 75, minMarks: 18.75, marksSecured: 30 },
                    { name: 'Sessional', maxMarks: 10, minMarks: '', marksSecured: 8 },
                    { name: 'Part-B Engineering Drawing', maxMarks: 75, minMarks: 18.75, marksSecured: 33 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 17 }
                ]
            },
            {
                paper: 'Practical',
                paperMaxMarks: 300,
                paperMinMarks: 180,
                totalMarksSecured: 238,
                subjects: [
                    { name: 'Trade Practical', maxMarks: 270, minMarks: '', marksSecured: 212 },
                    { name: 'Sessional', maxMarks: 30, minMarks: '', marksSecured: 26 }
                ]
            }
        ],
        totalMaxMarks: 700,
        totalSecured: 418
    },
    '2': {
        rollNumber: '00170829027113',
        traineeName: 'SHIV KUMAR PUJARI',
        academicSession: 'Aug 2017 (Semester 2)',
        tradeName: 'Electrician',
        examSession: 'Jul 2018',
        itiCode: 'PU29000103',
        itiName: 'Adarsh Educational Trust PROF.P.S.CHOUDARY I..T.I Kalaburagi',
        overallResult: 'Pass',
        resultDate: '16-Oct-2018',
        papers: [
            {
                paper: 'Paper-I',
                paperMaxMarks: 170,
                paperMinMarks: 68,
                totalMarksSecured: 126,
                subjects: [
                    { name: 'Trade Theory', maxMarks: 150, minMarks: 37.5, marksSecured: 111 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 15 }
                ]
            },
            {
                paper: 'Paper-II',
                paperMaxMarks: 135,
                paperMinMarks: 54,
                totalMarksSecured: 124,
                subjects: [
                    { name: 'Part-A Workshop Cal. & Sci.', maxMarks: 75, minMarks: 18.75, marksSecured: 75 },
                    { name: 'Sessional', maxMarks: 10, minMarks: '', marksSecured: 7 },
                    { name: 'Part-B Employability Skills', maxMarks: 50, minMarks: 12.5, marksSecured: 42 }
                ]
            },
            {
                paper: 'Paper-III',
                paperMaxMarks: 95,
                paperMinMarks: 38,
                totalMarksSecured: 53,
                subjects: [
                    { name: 'Engg. Drawing', maxMarks: 75, minMarks: 18.75, marksSecured: 37 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 16 }
                ]
            },
            {
                paper: 'Practical',
                paperMaxMarks: 300,
                paperMinMarks: 180,
                totalMarksSecured: 259,
                subjects: [
                    { name: 'Trade Practical', maxMarks: 270, minMarks: '', marksSecured: 235 },
                    { name: 'Sessional', maxMarks: 30, minMarks: '', marksSecured: 24 }
                ]
            }
        ],
        totalMaxMarks: 700,
        totalSecured: 562
    },
    '3': {
        rollNumber: '00170829027113',
        traineeName: 'SHIV KUMAR PUJARI',
        academicSession: 'Aug 2017 (Semester 3)',
        tradeName: 'Electrician',
        examSession: 'Jan 2019',
        itiCode: 'PU29000103',
        itiName: 'Adarsh Educational Trust PROF.P.S.CHOUDARY I..T.I Kalaburagi',
        overallResult: 'Pass',
        resultDate: '26-Apr-2019',
        papers: [
            {
                paper: 'Paper-I',
                paperMaxMarks: 170,
                paperMinMarks: 68,
                totalMarksSecured: 149,
                subjects: [
                    { name: 'Trade Theory', maxMarks: 150, minMarks: 37.5, marksSecured: 132 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 17 }
                ]
            },
            {
                paper: 'Paper-II',
                paperMaxMarks: 85,
                paperMinMarks: 34,
                totalMarksSecured: 77,
                subjects: [
                    { name: 'Workshop Cal. & Sci.', maxMarks: 75, minMarks: 18.75, marksSecured: 69 },
                    { name: 'Sessional', maxMarks: 10, minMarks: '', marksSecured: 8 }
                ]
            },
            {
                paper: 'Paper-III',
                paperMaxMarks: 95,
                paperMinMarks: 38,
                totalMarksSecured: 60,
                subjects: [
                    { name: 'Engg. Drawing', maxMarks: 75, minMarks: 18.75, marksSecured: 42 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 18 }
                ]
            },
            {
                paper: 'Practical',
                paperMaxMarks: 300,
                paperMinMarks: 180,
                totalMarksSecured: 259,
                subjects: [
                    { name: 'Trade Practical', maxMarks: 270, minMarks: '', marksSecured: 233 },
                    { name: 'Sessional', maxMarks: 30, minMarks: '', marksSecured: 26 }
                ]
            }
        ],
        totalMaxMarks: 650,
        totalSecured: 545
    },
    '4': {
        rollNumber: '00170829027113',
        traineeName: 'SHIV KUMAR PUJARI',
        academicSession: 'Aug 2017 (Semester 4)',
        tradeName: 'Electrician',
        examSession: 'Jul 2019',
        itiCode: 'PU29000103',
        itiName: 'Adarsh Educational Trust PROF.P.S.CHOUDARY I..T.I Kalaburagi',
        overallResult: 'Pass',
        resultDate: '01-Nov-2019',
        papers: [
            {
                paper: 'Paper-I',
                paperMaxMarks: 170,
                paperMinMarks: 68,
                totalMarksSecured: 134,
                subjects: [
                    { name: 'Trade Theory', maxMarks: 150, minMarks: 37.5, marksSecured: 117 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 17 }
                ]
            },
            {
                paper: 'Paper-II',
                paperMaxMarks: 85,
                paperMinMarks: 34,
                totalMarksSecured: 62,
                subjects: [
                    { name: 'Workshop Cal. & Sci.', maxMarks: 75, minMarks: 18.75, marksSecured: 54 },
                    { name: 'Sessional', maxMarks: 10, minMarks: '', marksSecured: 8 }
                ]
            },
            {
                paper: 'Paper-III',
                paperMaxMarks: 95,
                paperMinMarks: 38,
                totalMarksSecured: 53,
                subjects: [
                    { name: 'Engg. Drawing', maxMarks: 75, minMarks: 18.75, marksSecured: 36 },
                    { name: 'Sessional', maxMarks: 20, minMarks: '', marksSecured: 17 }
                ]
            },
            {
                paper: 'Practical',
                paperMaxMarks: 300,
                paperMinMarks: 180,
                totalMarksSecured: 260,
                subjects: [
                    { name: 'Trade Practical', maxMarks: 270, minMarks: '', marksSecured: 234 },
                    { name: 'Sessional', maxMarks: 30, minMarks: '', marksSecured: 26 }
                ]
            }
        ],
        totalMaxMarks: 650,
        totalSecured: 509
    }
};

// Load results when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Get semester from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    let semester = urlParams.get('semester');
    
    // Get from sessionStorage if not in URL
    if (!semester) {
        semester = sessionStorage.getItem('semester');
    }
    
    // Set dropdown value
    const semesterDropdown = document.getElementById('semesterSelect');
    if (semesterDropdown) {
        semesterDropdown.value = semester || '1';
        
        // Add change handler
        semesterDropdown.addEventListener('change', function() {
            if (this.value) {
                window.location.href = 'results.html?semester=' + this.value;
            }
        });
    }
    
    // Update search criteria
    document.getElementById('searchRollNumber').textContent = '0017082902713';
    
    // Handle "All" semester - show summary
    if (semester === 'all') {
        displayAllSemestersSummary();
    } else if (semester && semesterData[semester]) {
        displaySemesterResult(semester);
    } else {
        // Default to semester 1
        displaySemesterResult('1');
    }
});

function displaySemesterResult(semester) {
    const data = semesterData[semester];
    
    // Show single semester section, hide all semesters
    document.getElementById('singleSemesterResults').style.display = 'block';
    document.getElementById('allSemestersResults').style.display = 'none';
    
    // Update student info
    document.getElementById('rollNumber').textContent = data.rollNumber;
    document.getElementById('traineeName').textContent = data.traineeName;
    document.getElementById('academicSession').textContent = data.academicSession;
    document.getElementById('tradeName').textContent = data.tradeName;
    document.getElementById('examSession').textContent = data.examSession;
    document.getElementById('itiCode').textContent = data.itiCode;
    document.getElementById('itiName').textContent = data.itiName;
    document.getElementById('overallResult').textContent = data.overallResult;
    document.getElementById('resultDate').textContent = data.resultDate;
    
    // Update summary box
    document.getElementById('summaryRollNo').textContent = data.rollNumber;
    document.getElementById('summarySemester').textContent = semester;
    
    // Build marks table
    const tableBody = document.getElementById('marksTableBody');
    tableBody.innerHTML = '';
    
    data.papers.forEach(paper => {
        const paperRowCount = paper.subjects.length;
        
        paper.subjects.forEach((subject, index) => {
            const row = document.createElement('tr');
            
            if (index === 0) {
                row.innerHTML = `
                    <td rowspan="${paperRowCount}" class="paper-cell">${paper.paper}</td>
                    <td rowspan="${paperRowCount}">${paper.paperMaxMarks}</td>
                    <td rowspan="${paperRowCount}">${paper.paperMinMarks}</td>
                    <td rowspan="${paperRowCount}">${paper.totalMarksSecured}</td>
                    <td>${subject.name}</td>
                    <td>${subject.maxMarks}</td>
                    <td>${subject.minMarks}</td>
                    <td>${subject.marksSecured}</td>
                `;
            } else {
                row.innerHTML = `
                    <td>${subject.name}</td>
                    <td>${subject.maxMarks}</td>
                    <td>${subject.minMarks}</td>
                    <td>${subject.marksSecured}</td>
                `;
            }
            
            tableBody.appendChild(row);
        });
    });
    
    // Add total row
    const totalRow = document.createElement('tr');
    totalRow.className = 'total-row';
    totalRow.innerHTML = `
        <td colspan="1"><strong>Total</strong></td>
        <td><strong>${data.totalMaxMarks}</strong></td>
        <td></td>
        <td><strong>${data.totalSecured}</strong></td>
        <td><strong>Total</strong></td>
        <td><strong>${data.totalMaxMarks}</strong></td>
        <td></td>
        <td><strong>${data.totalSecured}</strong></td>
    `;
    tableBody.appendChild(totalRow);
}

function displayAllSemestersSummary() {
    // Hide single semester section, show all semesters
    document.getElementById('singleSemesterResults').style.display = 'none';
    document.getElementById('allSemestersResults').style.display = 'block';
    
    // Use data from semester 1 for header info
    const firstSemData = semesterData['1'];
    document.getElementById('allRollNumber').textContent = firstSemData.rollNumber;
    document.getElementById('allTraineeName').textContent = firstSemData.traineeName;
    document.getElementById('allAcademicSession').textContent = 'Aug 2017 (Semester All)';
    document.getElementById('allTradeName').textContent = firstSemData.tradeName;
    document.getElementById('allExamSession').textContent = 'Jul 2019';
    document.getElementById('allItiCode').textContent = firstSemData.itiCode;
    document.getElementById('allItiName').textContent = firstSemData.itiName;
    document.getElementById('allOverallResult').textContent = 'Pass';
    document.getElementById('allResultDate').textContent = '01-Nov-2019';
    
    // Build all semesters table
    const tableBody = document.getElementById('allSemestersTableBody');
    tableBody.innerHTML = '';
    
    let totalPaper1Max = 0, totalPaper1Secured = 0;
    let totalPaper2Max = 0, totalPaper2Secured = 0;
    let totalPaper3Max = 0, totalPaper3Secured = 0;
    let totalPracticalMax = 0, totalPracticalSecured = 0;
    let grandTotalMax = 0, grandTotalSecured = 0;
    
    // Add each semester row
    for (let i = 1; i <= 4; i++) {
        const data = semesterData[i.toString()];
        const row = document.createElement('tr');
        
        // Extract paper marks
        const paper1 = data.papers.find(p => p.paper === 'Paper-I');
        const paper2 = data.papers.find(p => p.paper === 'Paper-II');
        const paper3 = data.papers.find(p => p.paper === 'Paper-III');
        const practical = data.papers.find(p => p.paper === 'Practical');
        
        const paper1Max = paper1 ? paper1.paperMaxMarks : '';
        const paper1Secured = paper1 ? paper1.totalMarksSecured : '';
        const paper2Max = paper2 ? paper2.paperMaxMarks : '';
        const paper2Secured = paper2 ? paper2.totalMarksSecured : '';
        const paper3Max = paper3 ? paper3.paperMaxMarks : '';
        const paper3Secured = paper3 ? paper3.totalMarksSecured : '';
        const practicalMax = practical ? practical.paperMaxMarks : '';
        const practicalSecured = practical ? practical.totalMarksSecured : '';
        
        row.innerHTML = `
            <td>${i}</td>
            <td>Semester-${i}</td>
            <td>${paper1Max}</td>
            <td>${paper1Secured}</td>
            <td>${paper2Max}</td>
            <td>${paper2Secured}</td>
            <td>${paper3Max}</td>
            <td>${paper3Secured}</td>
            <td>${practicalMax}</td>
            <td>${practicalSecured}</td>
            <td><strong>${data.totalMaxMarks}</strong></td>
            <td><strong>${data.totalSecured}</strong></td>
        `;
        
        tableBody.appendChild(row);
        
        // Add to totals
        totalPaper1Max += paper1Max || 0;
        totalPaper1Secured += paper1Secured || 0;
        totalPaper2Max += paper2Max || 0;
        totalPaper2Secured += paper2Secured || 0;
        totalPaper3Max += paper3Max || 0;
        totalPaper3Secured += paper3Secured || 0;
        totalPracticalMax += practicalMax || 0;
        totalPracticalSecured += practicalSecured || 0;
        grandTotalMax += data.totalMaxMarks;
        grandTotalSecured += data.totalSecured;
    }
    
    // Add total row
    const totalRow = document.createElement('tr');
    totalRow.className = 'total-row';
    totalRow.innerHTML = `
        <td colspan="2"><strong>Total</strong></td>
        <td><strong>${totalPaper1Max}</strong></td>
        <td><strong>${totalPaper1Secured}</strong></td>
        <td><strong>${totalPaper2Max}</strong></td>
        <td><strong>${totalPaper2Secured}</strong></td>
        <td><strong>${totalPaper3Max}</strong></td>
        <td><strong>${totalPaper3Secured}</strong></td>
        <td><strong>${totalPracticalMax}</strong></td>
        <td><strong>${totalPracticalSecured}</strong></td>
        <td><strong>${grandTotalMax}</strong></td>
        <td><strong>${grandTotalSecured}</strong></td>
    `;
    tableBody.appendChild(totalRow);
}