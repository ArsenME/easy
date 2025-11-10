// Client-only booking create page (mocked data + behaviors)
$(function () {
	// Mock data sources
	const buildings = ['Main', 'North', 'South'];
	const equipmentTypes = ['Projector', 'Laptop', 'Microphone', 'Speaker'];
	const courses = [
		{ id: 1, name: 'Algorithms', code: 'CS201', students: 40 },
		{ id: 2, name: 'Databases', code: 'CS220', students: 35 },
		{ id: 3, name: 'Linear Algebra', code: 'MTH110', students: 50 }
	];

	// Populate selects and course list
	buildings.forEach(b => $('#building').append(`<option value="${b}">${b}</option>`));
	equipmentTypes.forEach(t => $('#equipmentFilter').append(`<option value="${t}">${t}</option>`));
	equipmentTypes.forEach(t => $('#equipmentSelect').append(`<option value="${t}">${t}</option>`));

	const $coursesContainer = $('#coursesContainer');
	courses.forEach(c => {
		const id = `course_${c.id}`;
		const item = `
			<div class="form-check mb-2">
				<input class="form-check-input course-checkbox" type="checkbox" value="${c.id}" id="${id}">
				<label class="form-check-label" for="${id}">
					<strong>${c.name}</strong> (${c.code})<br>
					<small class="text-muted">Students: ${c.students}</small>
				</label>
			</div>
		`;
		$coursesContainer.append(item);
	});

	// Toggle between Classroom and Equipment
	$('input[name="bookingType"]').on('change', function () {
		const v = $(this).val();
		if (v === '0') {
			$('#classroomFields').show();
			$('#equipmentFields').hide();
		} else {
			$('#classroomFields').hide();
			$('#equipmentFields').show();
		}
	});

	// Selected courses info
	$(document).on('change', '.course-checkbox', function () {
		const selected = $('.course-checkbox:checked');
		const $info = $('#selectedCoursesInfo');
		if (selected.length === 0) {
			$info.html('<div class="alert alert-warning mt-2"><i class="fas fa-exclamation-triangle"></i> Please select at least one course</div>');
			return;
		}
		const names = [];
		selected.each(function () {
			const label = $(this).next('label').find('strong').text();
			names.push(label);
		});
		$info.html(`<div class="alert alert-success mt-2"><i class="fas fa-check-circle"></i> <strong>${selected.length}</strong> course(s) selected: ${names.join(', ')}</div>`);
	});

	// Mock classroom search
	$('#searchClassrooms').on('click', function () {
		const list = [
			{ id: 1, building: 'Main', roomNumber: '101', capacity: 30, equipment: [{ name: 'Projector', quantity: 1 }] },
			{ id: 2, building: 'North', roomNumber: '202', capacity: 40, equipment: [{ name: 'Projector', quantity: 2 }, { name: 'Speaker', quantity: 2 }] }
		];
		renderClassrooms(list);
	});

	function renderClassrooms(classrooms) {
		const $list = $('#classroomList');
		$list.empty();
		if (!classrooms || classrooms.length === 0) {
			$list.html('<div class="alert alert-warning">No available classrooms found matching your criteria.</div>');
			$('#classroomResults').show();
			return;
		}
		classrooms.forEach(c => {
			const equipmentHTML = c.equipment && c.equipment.length
				? `<div class="mt-2"><strong>Equipment:</strong><br>${
					c.equipment.map(e => `<span class="badge bg-info me-1">${e.name}: ${e.quantity}</span>`).join('')
				}</div>` : '<div class="mt-2"><span class="text-muted">No equipment available</span></div>';
			const card = `
				<div class="card mb-2 classroom-card" data-id="${c.id}">
					<div class="card-body">
						<div class="row align-items-center">
							<div class="col-md-9">
								<h6 class="mb-1"><i class="fas fa-door-open text-primary"></i> ${c.building} - Room ${c.roomNumber}</h6>
								<p class="mb-1"><i class="fas fa-users text-secondary"></i> <strong>Capacity:</strong> ${c.capacity} students</p>
								${equipmentHTML}
							</div>
							<div class="col-md-3 text-end">
								<button type="button" class="btn btn-primary select-classroom" data-id="${c.id}">
									<i class="fas fa-check"></i> Select
								</button>
							</div>
						</div>
					</div>
				</div>`;
			$list.append(card);
		});
		$('#classroomResults').show();
	}

	$(document).on('click', '.select-classroom', function () {
		const id = $(this).data('id');
		$('#selectedClassroom').val(String(id));
		$('.classroom-card').removeClass('border-success border-3');
		$(this).closest('.classroom-card').addClass('border-success border-3');
		$('.select-classroom').prop('disabled', false).removeClass('btn-success').addClass('btn-primary').html('<i class="fas fa-check"></i> Select');
		$(this).prop('disabled', true).removeClass('btn-primary').addClass('btn-success').html('<i class="fas fa-check-circle"></i> Selected');
	});

	// Equipment availability (mock)
	$('#equipmentSelect, #date, #startTime, #endTime').on('change', function () {
		const equip = $('#equipmentSelect').val();
		const date = $('#date').val();
		const start = $('#startTime').val();
		const end = $('#endTime').val();
		if (equip && date && start && end) {
			$('#equipmentAvailability').removeClass('alert-danger').addClass('alert-success').text('Available quantity: 5').show();
			$('#quantity').attr('max', 5);
		}
	});

	// Submit (mock)
	$('#bookingForm').on('submit', function (e) {
		e.preventDefault();
		const type = $('input[name="bookingType"]:checked').val();
		if (type === '0') {
			if ($('.course-checkbox:checked').length === 0) {
				alert('Please select at least one course.');
				return;
			}
			if (!$('#selectedClassroom').val()) {
				alert('Please select a classroom.');
				return;
			}
		} else {
			if (!$('#equipmentSelect').val() || !$('#quantity').val()) {
				alert('Please select equipment and quantity.');
				return;
			}
		}
		alert('Booking created (demo).');
		window.location.href = 'Index.html';
	});

	// Set min date = today
	const today = new Date().toISOString().split('T')[0];
	$('#date').attr('min', today);
});

