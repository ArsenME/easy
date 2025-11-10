// Client-only Dashboard rendering (mock data)
$(function () {
	// Simulated user context
	const user = { fullName: 'Admin User', role: 'Admin' }; // change role to 'Teacher' to see teacher view

	$('#userFullName').text(user.fullName);
	$('#dashboardRole').text(user.role === 'Admin' ? 'Admin Dashboard' : 'Teacher Dashboard');

	// Mock stats
	const statsAdmin = [
		{ icon: 'fa-calendar-check', value: 128, label: 'Total Bookings', color: 'stat-blue' },
		{ icon: 'fa-clock', value: 7, label: 'Pending Approval', color: 'stat-warning' },
		{ icon: 'fa-door-open', value: 24, label: 'Classrooms', color: 'stat-orange' },
		{ icon: 'fa-users', value: 56, label: 'Users', color: 'stat-blue' }
	];
	const statsTeacher = [
		{ icon: 'fa-calendar-alt', value: 5, label: 'My Bookings', color: 'stat-blue' },
		{ icon: 'fa-clock', value: 2, label: 'Pending', color: 'stat-warning' },
		{ icon: 'fa-check-circle', value: 3, label: 'Confirmed', color: 'stat-orange' }
	];

	const stats = user.role === 'Admin' ? statsAdmin : statsTeacher;
	const $statsRow = $('#statsRow');
	stats.forEach(s => {
		$statsRow.append(`
			<div class="${user.role === 'Admin' ? 'col-md-3' : 'col-md-4'}">
				<div class="stat-card ${s.color}">
					<div class="stat-icon"><i class="fas ${s.icon}"></i></div>
					<div class="stat-content">
						<h3>${s.value}</h3>
						<p>${s.label}</p>
					</div>
				</div>
			</div>
		`);
	});

	// Mock recent bookings
	const recent = [
		{ id: 1, type: 'Classroom', status: 'Confirmed', date: '2025-11-12', start: '09:00', end: '10:30', user: 'Alice Johnson', room: '101', building: 'Main', qty: null },
		{ id: 2, type: 'Equipment', status: 'Pending', date: '2025-11-13', start: '11:00', end: '12:00', user: 'Bob Teacher', equipment: 'Projector', qty: 1 }
	];

	function badge(status) {
		switch (status.toLowerCase()) {
			case 'confirmed': return 'bg-success';
			case 'pending': return 'bg-warning';
			default: return 'bg-danger';
		}
	}

	const $recent = $('#recentBookings');
	if (!recent.length) {
		$('#noBookings').removeClass('d-none');
	} else {
		recent.forEach(b => {
			const isClassroom = b.type === 'Classroom';
			const headerIcon = isClassroom ? '<i class="fas fa-door-open text-primary"></i>' : '<i class="fas fa-tools text-warning"></i>';
			const headerTitle = isClassroom ? `Room ${b.room}` : b.equipment;
			const teacherLine = user.role === 'Admin' ? `<p><i class="fas fa-user"></i> <strong>Teacher:</strong> ${b.user}</p>` : '';
			const qtyLine = !isClassroom && b.qty != null ? `<p><i class="fas fa-boxes"></i> <strong>Quantity:</strong> ${b.qty}</p>` : '';
			const card = `
				<div class="col-md-6">
					<div class="booking-card">
						<div class="booking-card-header">
							<h5>${headerIcon} ${headerTitle}</h5>
							<span class="badge ${badge(b.status)}">${b.status}</span>
						</div>
						<div class="booking-card-body">
							${teacherLine}
							<p><i class="fas fa-calendar"></i> <strong>Date:</strong> ${new Date(b.date).toLocaleDateString()}</p>
							<p><i class="fas fa-clock"></i> <strong>Time:</strong> ${b.start} - ${b.end}</p>
							${qtyLine}
						</div>
						${user.role === 'Admin' && b.status === 'Pending' ? `
						<div class="booking-card-footer">
							<button type="button" class="btn btn-sm btn-success" data-action="approve" data-id="${b.id}">
								<i class="fas fa-check"></i> Approve
							</button>
							<button type="button" class="btn btn-sm btn-danger" data-action="reject" data-id="${b.id}">
								<i class="fas fa-times"></i> Reject
							</button>
						</div>` : ''}
					</div>
				</div>
			`;
			$recent.append(card);
		});
	}

	// Approve/Reject demo handlers
	$recent.on('click', '[data-action="approve"]', function () {
		const id = $(this).data('id');
		alert('Approved booking #' + id + ' (demo)');
	});
	$recent.on('click', '[data-action="reject"]', function () {
		const id = $(this).data('id');
		$('#rejectBookingId').val(id);
		new bootstrap.Modal(document.getElementById('rejectModal')).show();
	});
	$('#confirmRejectBtn').on('click', function () {
		const id = $('#rejectBookingId').val();
		const reason = $('#reason').val();
		if (!reason.trim()) return;
		alert('Rejected booking #' + id + ' for reason: ' + reason + ' (demo)');
		bootstrap.Modal.getInstance(document.getElementById('rejectModal')).hide();
		$('#reason').val('');
	});
});

