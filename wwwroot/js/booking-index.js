// Client-only My Bookings list with filtering (mock data)
$(function () {
	const bookings = [
		{ id: 1, type: 'Classroom', status: 'Pending', date: '2025-11-12', start: '09:00', end: '10:30', classroom: { building: 'Main', room: '101', capacity: 30 }, notes: '' },
		{ id: 2, type: 'Equipment', status: 'Confirmed', date: '2025-11-13', start: '11:00', end: '12:00', equipment: { name: 'Projector', qty: 1 }, notes: 'Need HDMI' },
		{ id: 3, type: 'Classroom', status: 'Rejected', date: '2025-11-15', start: '14:00', end: '16:00', classroom: { building: 'North', room: '202', capacity: 40 }, notes: '' }
	];

	function badgeForStatus(status) {
		switch (status.toLowerCase()) {
			case 'pending': return 'bg-warning';
			case 'confirmed': return 'bg-success';
			case 'rejected': return 'bg-danger';
			case 'cancelled': return 'bg-secondary';
			default: return 'bg-secondary';
		}
	}

	function iconForType(type) {
		return type.toLowerCase() === 'classroom' ? 'fa-door-open' : 'fa-tools';
	}

	function render(list) {
		const $root = $('#bookingList');
		$root.empty();
		if (!list.length) {
			$root.html('<div class="col-12"><div class="alert alert-info"><i class="fas fa-info-circle"></i> No bookings found.</div></div>');
			return;
		}
		list.forEach(b => {
			const statusBadge = badgeForStatus(b.status);
			const typeIcon = iconForType(b.type);
			let middle = '';
			if (b.type === 'Classroom' && b.classroom) {
				middle = `
					<p class="mb-2"><strong><i class="fas fa-map-marker-alt"></i> Location:</strong><br>
					${b.classroom.building} - Room ${b.classroom.room}
					<br><small class="text-muted">Capacity: ${b.classroom.capacity}</small></p>`;
			} else if (b.type === 'Equipment' && b.equipment) {
				middle = `
					<p class="mb-2"><strong><i class="fas fa-box"></i> Equipment:</strong><br>
					${b.equipment.name} (Qty: ${b.equipment.qty})</p>`;
			}
			const notes = b.notes ? `<p class="mb-2"><strong><i class="fas fa-sticky-note"></i> Notes:</strong><br><small>${b.notes}</small></p>` : '';
			const card = `
				<div class="col-md-6 mb-3">
					<div class="card h-100">
						<div class="card-header d-flex justify-content-between align-items-center">
							<span><i class="fas ${typeIcon}"></i> ${b.type} Booking</span>
							<span class="badge ${statusBadge}">${b.status}</span>
						</div>
						<div class="card-body">
							<h6 class="card-title"><i class="fas fa-calendar"></i> ${formatDate(b.date)}</h6>
							<p class="card-text"><i class="fas fa-clock"></i> ${b.start} - ${b.end}</p>
							${middle}
							${notes}
						</div>
						<div class="card-footer">
							<a href="Details.html?id=${b.id}" class="btn btn-sm btn-info">
								<i class="fas fa-eye"></i> Details
							</a>
							<small class="text-muted float-end">Created: ${formatDate(b.date)}</small>
						</div>
					</div>
				</div>`;
			$root.append(card);
		});
	}

	function formatDate(iso) {
		const d = new Date(iso);
		return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
	}

	function applyFilter(status) {
		if (!status || status === 'all') return render(bookings);
		render(bookings.filter(b => b.status.toLowerCase() === status));
	}

	// Filter buttons
	$('[data-status]').on('click', function () {
		const status = $(this).data('status');
		$('[data-status]').removeClass('btn-primary btn-warning btn-success btn-danger').addClass('btn-outline-primary btn-outline-warning btn-outline-success btn-outline-danger');
		$(this).removeClass('btn-outline-primary btn-outline-warning btn-outline-success btn-outline-danger');
		if (status === 'all') $(this).addClass('btn-primary'); else if (status === 'pending') $(this).addClass('btn-warning'); else if (status === 'confirmed') $(this).addClass('btn-success'); else if (status === 'rejected') $(this).addClass('btn-danger');
		applyFilter(status);
	});

	// Initial render
	render(bookings);
});

