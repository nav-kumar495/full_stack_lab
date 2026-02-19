<?php
include "db.php";

$roll = $_GET['roll'];

mysqli_query($conn, "DELETE FROM students WHERE roll_no='$roll'");

echo "Record Deleted<br>";
echo "<a href='view.php'>Back</a>";
?>
