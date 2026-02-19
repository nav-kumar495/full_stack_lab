<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>

<h2>Student Registration</h2>

<form action="insert.php" method="post">
    First Name: <input type="text" name="fname" required><br><br>
    Last Name: <input type="text" name="lname" required><br><br>
    Roll No: <input type="text" name="roll" required><br><br>
    Password: <input type="password" name="pass" required><br><br>
    Contact: <input type="text" name="contact" required><br><br>

    <input type="submit" value="Insert">
</form>

<br>
<a href="view.php">View Students</a>

</body>
</html>
