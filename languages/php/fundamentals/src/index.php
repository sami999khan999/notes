<?php
$notesFile = 'notes.txt';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && !empty($_POST['note'])) {
    $note = htmlspecialchars($_POST['note']);
    file_put_contents($notesFile, $note . PHP_EOL, FILE_APPEND);
    header("Location: /");
    exit;
}

$notes = file_exists($notesFile) ? file($notesFile, FILE_IGNORE_NEW_LINES) : [];
?>
<!DOCTYPE html>
<html>
<head>
    <title>PHP Notes App</title>
</head>
<body>
    <h1>PHP Notes App</h1>
    <?php echo "sami"?>

    <form method="POST">
        <input type="text" name="note" placeholder="Write a note" required>
        <button type="submit">Add</button>
    </form>

    <h2>Your Notes:</h2>
    <ul>
        <?php foreach ($notes as $note): ?>
            <li><?= $note ?></li>
        <?php endforeach; ?>
    </ul>
</body>
</html>
