# Testing Guide - Student Attendance System

Complete end-to-end testing procedures for the application.

## Test Environment
- Backend: http://localhost:5000
- Frontend: http://localhost:3000
- Database: MongoDB Atlas

## Pre-Testing Checklist

- [ ] Backend server running (`npm start`)
- [ ] Frontend server running (`npm run dev`)
- [ ] MongoDB Atlas connection is active
- [ ] No errors in browser console or terminal

---

## Test Scenario 1: User Registration & Authentication

### Test 1.1: Teacher Registration
**Steps:**
1. Go to http://localhost:3000
2. Click "Register" tab
3. Fill in registration form:
   - Name: John Teacher
   - Email: john.teacher@school.com
   - Password: SecurePass123
   - Phone: 9876543210
   - Subject: Mathematics

**Expected Result:**
- ✅ Account created successfully
- ✅ Redirected to Dashboard
- ✅ Teacher name shows in navigation

### Test 1.2: Teacher Login
**Steps:**
1. Logout from current session
2. Go to login page
3. Enter credentials:
   - Email: john.teacher@school.com
   - Password: SecurePass123

**Expected Result:**
- ✅ Login successful
- ✅ Dashboard loads
- ✅ Teacher name visible in navbar

### Test 1.3: Invalid Login
**Steps:**
1. Try login with wrong password
2. Try login with non-existent email

**Expected Result:**
- ✅ Error message shows
- ✅ User NOT logged in
- ✅ Redirected to login page

---

## Test Scenario 2: Student Management

### Test 2.1: Add Students
**Steps:**
1. Click "Students" in navigation
2. Click "+ Add Student"
3. Add first student:
   - Name: Alice Johnson
   - Roll No: 101
   - Email: alice@school.com
   - Class: Class A
   - Phone: 9999999991
   - Address: Delhi

4. Add second student:
   - Name: Bob Smith
   - Roll No: 102
   - Email: bob@school.com
   - Class: Class A
   - Phone: 9999999992
   - Address: Mumbai

5. Add third student (different class):
   - Name: Charlie Brown
   - Roll No: 201
   - Email: charlie@school.com
   - Class: Class B
   - Phone: 9999999993
   - Address: Bangalore

**Expected Result:**
- ✅ Success message appears
- ✅ Students appear in table
- ✅ Form clears after submission
- ✅ All 3 students visible

### Test 2.2: Search Students
**Steps:**
1. In Students page, use search box
2. Search by:
   - Name: "Alice" → Should show Alice
   - Roll No: "102" → Should show Bob
   - Email: "charlie" → Should show Charlie

**Expected Result:**
- ✅ Search results update in real-time
- ✅ Correct students filtered
- ✅ Case-insensitive search works

### Test 2.3: Delete Student
**Steps:**
1. Click Delete button on a student
2. Confirm deletion in popup

**Expected Result:**
- ✅ Student deleted successfully
- ✅ Success message shows
- ✅ Student removed from table

### Test 2.4: View Student Details
**Steps:**
1. Verify all student information displays:
   - Name
   - Roll No
   - Email
   - Class
   - Phone
   - Address

**Expected Result:**
- ✅ All details visible in table
- ✅ Data matches what was entered

---

## Test Scenario 3: Attendance Marking

### Test 3.1: Mark Attendance - Present
**Steps:**
1. Click "Attendance" in navigation
2. Select today's date (should be pre-filled)
3. Select "Class A" from class dropdown
4. For each student:
   - Click "✅ Present" button (turn green)
5. Click "Save Attendance"

**Expected Result:**
- ✅ Success message shows
- ✅ "Present" buttons turn green when clicked
- ✅ Attendance saved to database
- ✅ Attendance form clears

### Test 3.2: Mark Attendance - Mixed Status
**Steps:**
1. Select date and class again
2. Mark different statuses:
   - Alice: Present (✅)
   - Bob: Absent (❌)
   - (Other students if any)
3. Save attendance

**Expected Result:**
- ✅ All statuses saved correctly
- ✅ Buttons show active state
- ✅ Data persists in database

### Test 3.3: Mark Attendance - Leave Status
**Steps:**
1. Go to Attendance page
2. Select a date and class
3. Mark one student as "📋 Leave"
4. Save

**Expected Result:**
- ✅ Leave status saved
- ✅ Button shows active state
- ✅ Visible in attendance records

### Test 3.4: View Attendance Records
**Steps:**
1. Click "👁️ View Records" tab
2. Select a date with attendance marked
3. Verify records display

**Expected Result:**
- ✅ Table shows all attendance records
- ✅ Student name visible
- ✅ Roll number visible
- ✅ Class visible
- ✅ Status shows with emoji (✅/❌/📋)
- ✅ Date correct

### Test 3.5: Change Attendance Date
**Steps:**
1. In attendance view, change date picker
2. View records for different dates

**Expected Result:**
- ✅ Records update based on date
- ✅ Only attendance for selected date shown

---

## Test Scenario 4: Dashboard

### Test 4.1: Dashboard Statistics
**Steps:**
1. Click "Dashboard" in navigation
2. Verify statistics cards show:
   - Total Students count
   - Present Today count
   - Absent Today count

**Expected Result:**
- ✅ All cards display
- ✅ Numbers are accurate
- ✅ Updates when attendance changes
- ✅ Statistics match actual data

### Test 4.2: Quick Actions
**Steps:**
1. On Dashboard, locate "Quick Actions"
2. Click "📝 Manage Students"
3. Verify navigated to Students page
4. Go back to Dashboard
5. Click "📋 Mark Attendance"
6. Verify navigated to Attendance page

**Expected Result:**
- ✅ Navigation links work
- ✅ Pages load correctly
- ✅ Quick access is functional

---

## Test Scenario 5: Navigation & Logout

### Test 5.1: Navigation Bar
**Steps:**
1. Verify navbar shows:
   - 📚 Attendance System logo
   - Dashboard link
   - Students link
   - Attendance link
   - Teacher name
   - Logout button

**Expected Result:**
- ✅ All navigation items visible
- ✅ All links clickable
- ✅ Teacher name displays correctly

### Test 5.2: Logout
**Steps:**
1. Click "Logout" button
2. Verify redirected to login page
3. Try accessing /dashboard directly

**Expected Result:**
- ✅ Session ended
- ✅ Redirected to login
- ✅ Cannot access protected pages
- ✅ Token cleared from localStorage

---

## Test Scenario 6: Data Persistence

### Test 6.1: Refresh Page - Data Persists
**Steps:**
1. After marking attendance, refresh page (F5)
2. Go to attendance view records
3. Verify records still exist

**Expected Result:**
- ✅ Data persists after refresh
- ✅ Attendance records visible
- ✅ Student data intact

### Test 6.2: Logout & Login - Data Persists
**Steps:**
1. Logout
2. Login with same credentials
3. Check students list
4. Check attendance records

**Expected Result:**
- ✅ All data accessible
- ✅ Student records present
- ✅ Attendance history available

---

## Test Scenario 7: Error Handling

### Test 7.1: Duplicate Email
**Steps:**
1. Try adding student with email that already exists
2. Or try registering teacher with existing email

**Expected Result:**
- ✅ Error message shows
- ✅ User guided on issue
- ✅ Record not created

### Test 7.2: Required Field Validation
**Steps:**
1. Try submitting form with empty required fields

**Expected Result:**
- ✅ Form validation works
- ✅ Error shown for each field
- ✅ Cannot submit empty forms

### Test 7.3: Network Error Handling
**Steps:**
1. Stop backend server
2. Try any API operation in frontend
3. Restart backend

**Expected Result:**
- ✅ Error message shows
- ✅ App doesn't crash
- ✅ Works again after backend restarts

---

## Test Scenario 8: Responsive Design

### Test 8.1: Desktop View
**Steps:**
1. View on full desktop screen (1920x1080)
2. Verify all elements properly laid out

**Expected Result:**
- ✅ Layout looks good
- ✅ No horizontal scroll
- ✅ All content visible

### Test 8.2: Tablet View
**Steps:**
1. Open DevTools (F12)
2. Set device to iPad (768x1024)
3. Navigate through all pages

**Expected Result:**
- ✅ Content readable
- ✅ Buttons accessible
- ✅ Tables responsive

### Test 8.3: Mobile View
**Steps:**
1. Open DevTools
2. Set device to iPhone (375x667)
3. Navigate and interact

**Expected Result:**
- ✅ Stack layout works
- ✅ Touch-friendly buttons
- ✅ No overflow issues

---

## Test Checklist Summary

| Feature | Status | Notes |
|---------|--------|-------|
| User Registration | [ ] | |
| User Login | [ ] | |
| Add Students | [ ] | |
| Search Students | [ ] | |
| Delete Students | [ ] | |
| Mark Attendance | [ ] | |
| View Records | [ ] | |
| Dashboard Stats | [ ] | |
| Navigation | [ ] | |
| Logout | [ ] | |
| Data Persistence | [ ] | |
| Error Handling | [ ] | |
| Responsive Design | [ ] | |

---

## Bug Reporting Template

If you find any issues:

```
**Bug Title:** [Brief description]

**Environment:**
- Browser: [Chrome/Firefox/Safari/Edge]
- OS: [Windows/Mac/Linux]
- Page: [Where bug occurs]

**Steps to Reproduce:**
1. [First step]
2. [Second step]
3. [etc]

**Expected Result:**
[What should happen]

**Actual Result:**
[What actually happened]

**Screenshots/Logs:**
[If applicable]
```

---

## Performance Testing

Monitor these metrics:

1. **Page Load Time:** Should be < 3 seconds
2. **API Response Time:** Should be < 500ms
3. **Database Queries:** Check MongoDB Atlas metrics
4. **Memory Usage:** Monitor browser DevTools

---

## Sign-Off

After completing all tests, get approval from:
- [ ] Development Team
- [ ] QA Team (if applicable)
- [ ] Product Owner

**Tested By:** _______________
**Date:** _______________
**Status:** ☐ PASS ☐ FAIL
