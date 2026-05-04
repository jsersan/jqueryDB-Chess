$(function () {
    load(1);
});

function load() {
    const query = $("#q").val();
    const parametros = {"action": "ajax", 'query': query};
    $("#loader").fadeIn('slow');
    $.ajax({
        url: 'ajax/listar_terceros.php',
        data: parametros,
        beforeSend: function (objeto) {
            $("#loader").html("Cargando...");
        },
        success: function (data) {
            $(".outer_div").html(data).fadeIn('slow');
            $("#loader").html("");
        }
    })
}

$('#editProductModal').on('show.bs.modal', function (event) {

    const button = $(event.relatedTarget); // Button that triggered the modal


    const id = button.data('id');
    $('#edit_id').val(id);

    const name = button.data('name');
    $('#edit_name').val(name);
    const lastname = button.data('lastname');
    $('#edit_lastname').val(lastname);
    const address = button.data('address');
    $('#edit_address').val(address);
    const phone = button.data('phone');
    $('#edit_phone').val(phone);
    const email = button.data('email');
    $('#edit_email').val(email)
});

$('#deleteProductModal').on('show.bs.modal', function (event) {
    const button = $(event.relatedTarget); // Button that triggered the modal
    const id = button.data('id');
    $('#delete_id').val(id)
});


$("#edit_product").submit(function (event) {
    const parametros = $(this).serialize();
    $.ajax({
        type: "POST",
        url: "ajax/editar_tercero.php",
        data: parametros,
        beforeSend: function (objeto) {
            $("#resultados").html("Enviando...");
        },
        success: function (datos) {
            $("#resultados").html(datos);
            load();
            $('#editProductModal').modal('hide');
        }
    });
    event.preventDefault();
});


$("#add_product").submit(function (event) {
    const parametros = $(this).serialize();
    $.ajax({
        type: "POST",
        url: "ajax/guardar_tercero.php",
        data: parametros,
        beforeSend: function (objeto) {
            $("#resultados").html("Enviando...");
        },
        success: function (datos) {
            $("#resultados").html(datos);
            load();
            $('#addProductModal').modal('hide');
        }
    });
    event.preventDefault();
});

$("#delete_product").submit(function (event) {
    const parametros = $(this).serialize();
    $.ajax({
        type: "POST",
        url: "ajax/eliminar_tercero.php",
        data: parametros,
        beforeSend: function (objeto) {
            $("#resultados").html("Enviando...");
        },
        success: function (datos) {
            $("#resultados").html(datos);
            load();
            $('#deleteProductModal').modal('hide');
        }
    });
    event.preventDefault();
});