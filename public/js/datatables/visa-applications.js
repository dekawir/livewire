/**
 * Visa Applications DataTable
 * Handles DataTable initialization, bulk actions, and row selection
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    $(document).ready(function() {
        initVisaDataTable();
    });

    /**
     * Initialize Visa Applications DataTable
     */
    function initVisaDataTable() {
        // Configuration object that can be passed from Blade
        const config = window.visaDataTableConfig || {
            ajaxUrl: window.location.href,
            editRouteTemplate: '/visa-applications/:id'
        };

        // Toggle Bulk Action Forms
        $('#bulk_action').on('change', function() {
            const action = $(this).val();
            
            // Hide all forms first
            $('#bulkActionFormDocStatus').hide();
            $('#bulkActionFormSubmission').hide();
            $('#bulk_action_hide').hide();
            
            // Show selected form
            if (action === 'doc') {
                $('#bulkActionFormDocStatus').show();
                $('#bulk_action_hide').show();
            } else if (action === 'submission') {
                $('#bulkActionFormSubmission').show();
                $('#bulk_action_hide').show();
            }
        });

        // Hide Bulk Action Forms
        $('#bulk_action_hide').on('click', function() {
            $('#bulkActionFormDocStatus').hide();
            $('#bulkActionFormSubmission').hide();
            $('#bulk_action_hide').hide();
            $('#bulk_action').val('');
        });
        
        // Trigger change on load to set initial state
        $('#bulk_action').trigger('change');

        // Bulk Action: Dynamic Status Dropdown
        $('#bulk_submission_visa').on('change', function() {
            const selectedOption = $(this).find(':selected');
            const processes = selectedOption.data('processes'); 
            const statusSelect = $('#bulk_submission_status');
            
            // Clear existing options
            statusSelect.empty().append('<option value="">Select</option>');
            
            if (processes && Array.isArray(processes)) {
                $.each(processes, function(index, process) {
                    statusSelect.append('<option value="' + process.key + '">' + process.label + '</option>');
                });
            }
            
            statusSelect.trigger('change'); 
        });

        // Bulk Action: Dynamic Agency Code Dropdown
        $('#bulk_submission_agency').on('change', function() {
            const selectedOption = $(this).find(':selected');
            const codes = selectedOption.data('codes'); 
            const codeSelect = $('#bulk_submission_agency_code');
            
            // Clear existing options
            codeSelect.empty().append('<option value="">Select</option>');
            
            if (codes && Array.isArray(codes)) {
                $.each(codes, function(index, code) {
                    codeSelect.append('<option value="' + code + '">' + code + '</option>');
                });
            }
            
            codeSelect.trigger('change');
        });

        // Initialize date pickers
        $('#bulk_submission_submit_to_immigration, #bulk_submission_deadline').daterangepicker({
            singleDatePicker: true,
            opens: typeof isRtl !== 'undefined' && isRtl ? 'left' : 'right'
        });

        // Row selection management
        const selectedRows = new Set();
        
        function updateSelectedCount() {
            const count = selectedRows.size;
            $('#header-selected-count').html(count > 0 ? '(' + count + ' selected)' : '');
        }

        // Select All Checkbox Logic
        $(document).on('change', '#check-all', function() {
            const isChecked = $(this).is(':checked');
            $('.dt-checkboxes').prop('checked', isChecked).trigger('change');
            
            $('.dt-checkboxes').each(function() {
                const id = $(this).val();
                if (isChecked) {
                    selectedRows.add(id);
                } else {
                    selectedRows.delete(id);
                }
            });
            updateSelectedCount();
        });

        // Individual checkbox logic
        $(document).on('change', '.dt-checkboxes', function() {
            const id = $(this).val();
            if ($(this).is(':checked')) {
                selectedRows.add(id);
            } else {
                selectedRows.delete(id);
            }
            
            const allChecked = $('.dt-checkboxes').length > 0 && $('.dt-checkboxes').length === $('.dt-checkboxes:checked').length;
            $('#check-all').prop('checked', allChecked);
            updateSelectedCount();
        });

        // Initialize DataTable
        const dt_visa_table = $('#visa-data');

        if (dt_visa_table.length) {
            const dt_visa = dt_visa_table.DataTable({
                processing: true,
                serverSide: true,
                ajax: config.ajaxUrl,
                columns: [
                    { data: '_id' },
                    { data: '_id' },
                    { data: 'trx_date' },
                    { data: 'inv_number' },
                    { data: 'service_name' },
                    { data: 'full_name' },
                    { data: 'trx_status' },
                    { data: 'doc_status' }
                ],
                columnDefs: [
                    {
                        // Checkbox
                        targets: 0,
                        render: function(data, type, full, meta) {
                            const isChecked = selectedRows.has(data) ? 'checked' : '';
                            return '<input type="checkbox" class="dt-checkboxes form-check-input" value="' + data + '" ' + isChecked + '>';
                        },
                        orderable: false,
                        searchable: false,
                        addClass: 'text-center'
                    },
                    {
                        // Option (Edit)
                        targets: 1,
                        render: function(data, type, full, meta) {
                            let showUrl = config.editRouteTemplate.replace(':id', data);
                            return '<a href="' + showUrl + '" class="btn btn-icon btn-text-secondary rounded-pill waves-effect item-edit"><i class="icon-base ti tabler-file-arrow-right"></i></a>';
                        },
                        orderable: false,
                        searchable: false,
                        addClass: 'text-center'
                    },
                    {
                        // Invoice
                        targets: 3,
                        render: function(data, type, full, meta) {
                            return data;
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Personal Detail
                        targets: 5,
                        render: function(data, type, full, meta) {
                            let output = '<div><strong>' + (data ? data : 'N/A') + '</strong></div>';
                            let sub = '<div class="text-muted small">';
                            if (full['travel_doc']) {
                                sub += full['travel_doc'];
                            }
                            if (full['email']) {
                                sub += (full['travel_doc'] ? ' • ' : '') + full['email'];
                            }
                            sub += '</div>';
                            return output + sub;
                        }
                    },
                    {
                        // Transaction Status
                        targets: 6,
                        render: function(data, type, full, meta) {
                            const status = data ? data.toLowerCase() : '';
                            let color = 'warning';
                            if (['completed', 'success'].includes(status)) {
                                color = 'success';
                            } else if (['failed', 'rejected'].includes(status)) {
                                color = 'danger';
                            }
                            return '<span class="badge bg-label-' + color + '">' + (data ? data.charAt(0).toUpperCase() + data.slice(1).toLowerCase() : 'Pending') + '</span>';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Doc Status
                        targets: 7,
                        render: function(data, type, full, meta) {
                            const status = data ? data.toLowerCase() : 'unchecked';
                            let color = 'secondary';
                            if (status === 'completed') {
                                color = 'success';
                            } else if (status === 'revision') {
                                color = 'warning';
                            }
                            return '<span class="badge bg-label-' + color + '">' + (data ? data.charAt(0).toUpperCase() + data.slice(1).toLowerCase() : 'Unchecked') + '</span>';
                        },
                        addClass: 'text-center'
                    }
                ],
                order: [[2, 'desc']],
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
                    
                    const allChecked = $('.dt-checkboxes').length > 0 && $('.dt-checkboxes').length === $('.dt-checkboxes:checked').length;
                    $('#check-all').prop('checked', allChecked);
                    
                    updateSelectedCount();
                }
            });
        }
    }
})();
