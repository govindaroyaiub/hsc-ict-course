export type Project = { files: Record<string, string> }

const nav = `<p>
    <a href="index.html">Home</a> |
    <a href="about.html">About</a> |
    <a href="routine.html">Routine</a> |
    <a href="contact.html">Contact</a>
  </p>`

const school = (): Project => ({
  files: {
    'index.html': `<!DOCTYPE html>
<html>
<head>
  <title>Shapla College</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Shapla College, Dhaka</h1>
  ${nav}
  <hr>
  <img src="shapla.jpg" alt="Shapla flower" width="300">
  <h2>Welcome</h2>
  <p>Welcome to the website of Shapla College. We teach <b>Science</b>, <b>Commerce</b> and <b>Humanities</b> at HSC level.</p>
  <h3>Notice board</h3>
  <ul>
    <li>HSC test exam starts on 5 January.</li>
    <li>ICT lab is open every day from 2 pm.</li>
  </ul>
</body>
</html>
`,
    'about.html': `<!DOCTYPE html>
<html>
<head>
  <title>About us</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>About us</h1>
  ${nav}
  <hr>
  <img src="flag.png" alt="Flag of Bangladesh" width="200">
  <p>Shapla College was founded in 1971.</p>
  <ol>
    <li>3 groups</li>
    <li>40 teachers</li>
    <li>1200 students</li>
  </ol>
</body>
</html>
`,
    'routine.html': `<!DOCTYPE html>
<html>
<head>
  <title>Class routine</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Class routine</h1>
  ${nav}
  <hr>
  <table border="1" cellpadding="8">
    <tr bgcolor="#006a4e">
      <th><font color="white">Day</font></th>
      <th><font color="white">9:00</font></th>
      <th><font color="white">10:00</font></th>
    </tr>
    <tr><td>Sunday</td><td>Physics</td><td>ICT</td></tr>
    <tr><td>Monday</td><td colspan="2">Practical</td></tr>
  </table>
</body>
</html>
`,
    'contact.html': `<!DOCTYPE html>
<html>
<head>
  <title>Contact</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Contact us</h1>
  ${nav}
  <hr>
  <form>
    <label>Name: <input type="text" name="name"></label><br><br>
    <label>Message:<br><textarea name="message" rows="4" cols="40"></textarea></label><br><br>
    <input type="submit" value="Send">
  </form>
</body>
</html>
`,
    'style.css': `body {
  font-family: sans-serif;
  max-width: 760px;
  margin: 0 auto;
  padding: 20px;
}
h1 {
  color: #006a4e;
}
a {
  color: #c8371e;
}
`
  }
})

const portfolio = (): Project => ({
  files: {
    'index.html': `<!DOCTYPE html>
<html>
<head>
  <title>My portfolio</title>
</head>
<body bgcolor="#f4f6f8">
  <img src="avatar.png" alt="My photo" width="120">
  <h1>Hi, I am Rafi</h1>
  <p>HSC student. I like coding, cricket and photography.</p>
  <p><a href="projects.html">See my projects</a></p>
</body>
</html>
`,
    'projects.html': `<!DOCTYPE html>
<html>
<head>
  <title>My projects</title>
</head>
<body bgcolor="#f4f6f8">
  <h1>Projects</h1>
  <ul>
    <li>A number converter</li>
    <li>My school website</li>
  </ul>
  <p><a href="index.html">Back home</a></p>
</body>
</html>
`
  }
})

const blank = (): Project => ({
  files: {
    'index.html': `<!DOCTYPE html>
<html>
<head>
  <title>My website</title>
</head>
<body>
  <h1>My website</h1>
  <p>Start writing here.</p>
</body>
</html>
`
  }
})

export const TEMPLATES = [
  { en: 'College website (5 files)', bn: 'কলেজের ওয়েবসাইট (৫টি ফাইল)', make: school },
  { en: 'Personal portfolio (2 pages)', bn: 'ব্যক্তিগত পোর্টফোলিও (২টি পেজ)', make: portfolio },
  { en: 'Blank page', bn: 'খালি পেজ', make: blank }
]
