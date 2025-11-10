// Client-side rendering for Class Schedules
$(function () {
	// Mock schedules; replace with fetch('/api/schedules') if available
	const schedules = [
		{
			courseName: 'Computer Science',
			courseCode: 'CS101',
			classroom: { roomNumber: '201', building: 'Main' },
			dayOfWeek: 'Mon',
			startTime: '09:00',
			endTime: '10:30',
			instructorName: 'Dr. Smith',
			semester: { start: 'Sep 01', end: 'Dec 20, 2025' },
			isActive: true
		},
		{
			courseName: 'Mathematics',
			courseCode: 'MTH202',
			classroom: { roomNumber: '105', building: 'North' },
			dayOfWeek: 'Wed',
			startTime: '11:00',
			endTime: '12:30',
			instructorName: null,
			semester: { start: 'Sep 01', end: 'Dec 20, 2025' },
			isActive: false
		}
	];

	function renderSchedules(list) {
		const $tbody = $('#schedulesBody');
		$tbody.empty();
		list.forEach(s => {
			const statusBadge = s.isActive ? 'bg-success' : 'bg-danger';
			const statusText = s.isActive ? 'Active' : 'Inactive';
			const instructor = s.instructorName ? s.instructorName : 'TBA';
			const row = `
				<tr>
					<td><strong>${s.courseName}</strong></td>
					<td><span class="badge bg-info">${s.courseCode}</span></td>
					<td><i class="fas fa-door-open text-primary"></i> Room ${s.classroom.roomNumber} - ${s.classroom.building}</td>
					<td><span class="badge bg-primary">${s.dayOfWeek}</span></td>
					<td><i class="fas fa-clock"></i> ${s.startTime} - ${s.endTime}</td>
					<td><small>${instructor}</small></td>
					<td><small class="text-muted">${s.semester.start} - ${s.semester.end}</small></td>
					<td><span class="badge ${statusBadge}">${statusText}</span></td>
				</tr>
			`;
			$tbody.append(row);
		});
	}

	$('#backToAdmin').on('click', function (e) {
		e.preventDefault();
		window.history.back();
	});

	renderSchedules(schedules);
});

