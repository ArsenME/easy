// Client-only Booking Details page (mock data)
$(function () {
	const mock = {
		1: {
			id: 1, type: 'Classroom', status: 'Pending', date: '2025-11-12', start: '09:00', end: '10:30',
			user: { name: 'Alice Johnson', email: 'alice@metaclass.am' },
			classroom: { building: 'Main', room: '101', capacity: 30, notes: 'Near entrance', equipment: [{ name: 'Projector', qty: 1, ok: true }] },
			courses: [{ name: 'Algorithms', code: 'CS201', students: 40 }, { name: 'Databases', code: 'CS220', students: 35 }],
			createdAt: '2025-11-01T10:00:00Z'
		},
		2: {
			id: 2, type: 'Equipment', status: 'Confirmed', date: '2025-11-13', start: '11:00', end: '12:00',
			user: { name: 'Bob Teacher', email: 'bob@metaclass.am' },
			equipment: { name: 'Projector', qty: 1, total: 10, forClassroom: 'Lab 2' },
			notes: 'Need HDMI', createdAt: '2025-11-02T09:00:00Z'
		}
	};

	function badgeForStatus(status) {
		switch (status.toLowerCase()) {
			case 'pending': return 'bg-warning';
			case 'confirmed': return 'bg-success';
			case 'rejected': return 'bg-danger';
			case 'cancelled': return 'bg-secondary';
			default: return 'bg-secondary';
		}
	}

	function formatDateTime(iso) {
		const d = new Date(iso);
		return d.toLocaleString();
	}

	const id = new URLSearchParams(window.location.search).get('id') || '1';
	const b = mock[id] || mock[1];

	$('#statusBadge').removeClass().addClass(`badge ${badgeForStatus(b.status)}`).text(b.status);

	let html = `
		<div class="mb-4">
			<h5><i class="fas fa-user"></i> Teacher Information</h5>
			<p class="mb-1"><strong>Name:</strong> ${b.user.name}</p>
			<p class="mb-1"><strong>Email:</strong> ${b.user.email}</p>
		</div>
		<div class="mb-4">
			<h5><i class="fas fa-calendar"></i> Booking Information</h5>
			<p class="mb-1"><strong>Type:</strong> ${b.type}</p>
			<p class="mb-1"><strong>Date:</strong> ${new Date(b.date).toLocaleDateString()}</p>
			<p class="mb-1"><strong>Time:</strong> ${b.start} - ${b.end}</p>
			<p class="mb-1"><strong>Status:</strong> <span class="badge ${badgeForStatus(b.status)}">${b.status}</span></p>
			<p class="mb-1"><strong>Created:</strong> ${formatDateTime(b.createdAt)}</p>
		</div>
	`;

	if (b.type === 'Classroom' && b.classroom) {
		const eqHtml = b.classroom.equipment && b.classroom.equipment.length
			? `<div class="mt-3"><strong>Available Equipment:</strong><div class="mt-2">${
				b.classroom.equipment.map(e => `<span class="badge ${e.ok ? 'bg-success' : 'bg-danger'} me-2 mb-1">${e.name}: ${e.qty} ${e.ok ? '✓' : '✗'}</span>`).join('')
			}</div></div>` : '';
		html += `
			<div class="mb-4">
				<h5><i class="fas fa-door-open"></i> Classroom Information</h5>
				<p class="mb-1"><strong>Building:</strong> ${b.classroom.building}</p>
				<p class="mb-1"><strong>Room Number:</strong> ${b.classroom.room}</p>
				<p class="mb-1"><strong>Capacity:</strong> ${b.classroom.capacity} students</p>
				${eqHtml}
				${b.classroom.notes ? `<div class="mt-3"><strong>Additional Notes:</strong><p class="text-muted">${b.classroom.notes}</p></div>` : ''}
			</div>
		`;
		if (b.courses && b.courses.length) {
			const total = b.courses.reduce((sum, c) => sum + (c.students || 0), 0);
			html += `
				<div class="mb-4">
					<h5><i class="fas fa-book"></i> Course Information (${b.courses.length} Course(s))</h5>
					${b.courses.map(c => `
						<div class="card mb-2"><div class="card-body">
							<h6 class="card-title">${c.name}</h6>
							<p class="mb-1"><strong>Course Code:</strong> ${c.code}</p>
							<p class="mb-1"><strong>Students Enrolled:</strong> ${c.students}</p>
						</div></div>
					`).join('')}
					<div class="alert alert-info mt-2"><strong>Total Students Across All Courses:</strong> ${total}</strong></div>
				</div>
			`;
		}
	}

	if (b.type === 'Equipment' && b.equipment) {
		html += `
			<div class="mb-4">
				<h5><i class="fas fa-tools"></i> Equipment Information</h5>
				<p class="mb-1"><strong>Equipment Name:</strong> ${b.equipment.name}</p>
				<p class="mb-1"><strong>Quantity Requested:</strong> ${b.equipment.qty}</p>
				<p class="mb-1"><strong>Total Available:</strong> ${b.equipment.total}</p>
				${b.equipment.forClassroom ? `<p class="mb-1"><strong>For Classroom:</strong> ${b.equipment.forClassroom}</p>` : ''}
			</div>
		`;
	}

	if (b.notes) {
		html += `
			<div class="mb-4">
				<h5><i class="fas fa-sticky-note"></i> Additional Notes</h5>
				<p>${b.notes}</p>
			</div>
		`;
	}

	$('#detailsBody').html(html);
});

