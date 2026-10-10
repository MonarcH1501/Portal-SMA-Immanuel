<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap 4 DatePicker</title>
    <script src="../datepicker/jquery.js"></script>
    <link rel="stylesheet" href="../datepicker/bootstrap.css" crossorigin="anonymous">
    <script src="../datepicker/js/gijgo.js" type="text/javascript"></script>
    <link href="../datepicker/css/gijgo.css" rel="stylesheet" type="text/css" />
</head>
<body>
    <input id="datepicker" width="276" />
    <script>
        $('#datepicker').datepicker({
            uiLibrary: 'bootstrap4',modal: true
        });
    </script>
</body>
</html>