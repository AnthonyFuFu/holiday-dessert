export function success(message) {
    window.swal({
        title: message,
        type: 'success',
        confirmButtonColor: '#3085d6',
        confirmButtonText: '確定'
    })
}

export function warning(message) {
    window.swal({
        title: message,
        type: 'warning',
        confirmButtonColor: '#DD6B55',
        confirmButtonText: '確定',
        closeOnConfirm: false
    })
}
