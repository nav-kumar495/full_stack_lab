<?php
include "db.php";
$result = mysqli_query($conn, "SELECT * FROM students");
?>

<h2>Student Records</h2>

<table border="1" cellpadding="8">
<tr>
    <th>ID</th>
    <th>Name</th>
    <th>Roll</th>
    <th>Contact</th>
    <th>Delete</th>
</tr>

<?php
while ($row = mysqli_fetch_assoc($result)) {
    echo "<tr>
            <td>{$row['id']}</td>
            <td>{$row['first_name']} {$row['last_name']}</td>
            <td>{$row['roll_no']}</td>
            <td>{$row['contact']}</td>
            <td><a href='delete.php?roll={$row['roll_no']}'>Delete</a></td>
          </tr>";
}
?>
</table>

<br>
<a href="index.php">Back</a>
