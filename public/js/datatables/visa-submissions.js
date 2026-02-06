/**
 * Visa Submissions DataTable
 * Handles DataTable initialization for submissions
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    $(document).ready(function() {
        initSubmissionDataTable();
    });

    /**
     * Initialize Visa Submissions DataTable
     */
    function initSubmissionDataTable() {
        // Configuration object that can be passed from Blade
        const config = window.submissionDataTableConfig || {
            ajaxUrl: window.location.href,
            editRouteTemplate: '/visa-submissions/:id'
        };

        // Initialize DataTable
        const dt_submission_table = $('#visa-data');

        if (dt_submission_table.length) {
            const dt_submission = dt_submission_table.DataTable({
                processing: true,
                serverSide: true,
                ajax: config.ajaxUrl,
                columns: [
                    { data: '_id' },
                    { data: 'full_name' },
                    { data: 'travel_doc' },
                    { data: 'nationality' },
                    { data: 'visa_type' },
                    { data: 'service_name' },
                    { data: 'sub_status' },
                    { data: 'process_code' },
                    { data: 'app_no' },
                    { data: 'submit_immi' },
                    { data: 'process_at' },
                    { data: 'update_state' },
                    { data: 'dead_line' },
                    { data: 'overstay' },
                    { data: 'sub_created' },
                    { data: 'trx_date' },
                    { data: 'trx_updated' },
                    { data: 'sub_id' }
                ],
                columnDefs: [
                    {
                        // Checkbox (Col 0)
                        targets: 0,
                        render: function(data, type, full, meta) {
                            return '<input type="checkbox" class="dt-checkboxes form-check-input" value="' + data + '">';
                        },
                        orderable: false,
                        searchable: false,
                        addClass: 'text-center'
                    },
                    {
                        // Status (Col 6)
                        targets: 6,
                        render: function(data, type, full, meta) {
                            const status = data ? data.toLowerCase() : '';
                            let color = 'secondary';
                            if (['completed', 'success', 'approved'].includes(status)) {
                                color = 'success';
                            } else if (['failed', 'rejected'].includes(status)) {
                                color = 'danger';
                            } else if (['process', 'in process'].includes(status)) {
                                color = 'info';
                            } else if (['pending'].includes(status)) {
                                color = 'warning';
                            }
                            return '<span class="badge bg-label-' + color + '">' + (data ? data.charAt(0).toUpperCase() + data.slice(1).toLowerCase() : 'Pending') + '</span>';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Update State (Col 11)
                        targets: 11,
                        render: function(data, type, full, meta) {
                            return data ? '<span class="badge bg-label-primary">' + data + '</span>' : '';
                        }
                    },
                    {
                        // Option (Col 17)
                        targets: 17,
                        render: function(data, type, full, meta) {
                            let editUrl = config.editRouteTemplate.replace(':id', data);
                            return '<a href="' + editUrl + '" class="btn btn-icon btn-text-secondary rounded-pill waves-effect item-edit"><i class="icon-base ti tabler-file-arrow-right"></i></a>';
                        },
                        orderable: false,
                        searchable: false,
                        addClass: 'text-center'
                    }
                ],
                order: [[14, 'desc']], // Sort by submission created date
                buttons: [],
                displayLength: 10,
                lengthMenu: [10, 25, 50, 75, 100],
                pagingType: 'full_numbers',
                language: {
                    paginate: {
                        first: '<i class="icon-base ti tabler-chevrons-left icon-sm"></i>',
                        previous: '<i class="icon-base ti tabler-chevron-left icon-sm"></i>',
                        next: '<i class="icon-base ti tabler-chevron-right icon-sm"></i>',
                        last: '<i class="icon-base ti tabler-chevrons-right icon-sm"></i>'
                    }
                },
                drawCallback: function(settings) {
                    if (typeof drawDataTablePagination === 'function') {
                        drawDataTablePagination.call(this, settings);
                    }
                }
            });
        }
    }
})();
