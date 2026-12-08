import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Question from './models/Question.js';
const demoQuestions = [
  ['Which HTML element is used to create a hyperlink?',['<link>','<a>','<href>','<url>'],1,'The anchor element creates hyperlinks.'],
  ['Which JavaScript keyword declares a block-scoped variable that can be reassigned?',['const','static','let','final'],2,'let declares a block-scoped, reassignable variable.'],
  ['Which HTTP method is commonly used to retrieve a resource?',['POST','GET','PATCH','DELETE'],1,'GET requests a representation of a resource.'],
  ['What does CSS stand for?',['Computer Style Sheets','Creative Style System','Cascading Style Sheets','Colorful Styling Syntax'],2,'CSS stands for Cascading Style Sheets.'],
  ['Which MongoDB structure stores a set of documents?',['Table','Collection','Worksheet','Schema'],1,'A collection groups MongoDB documents.'],
  ['Which React hook is commonly used to manage local component state?',['useFetch','useState','useRoute','useClass'],1,'useState adds state to a function component.'],
  ['Which status code commonly indicates a successful HTTP request?',['301','401','200','500'],2,'200 means OK.'],
  ['Which Node.js module format is used by import/export syntax?',['ES modules','CSS modules','HTML modules','SQL modules'],0,'ES modules use import and export.'],
  ['Why should passwords be hashed before storage?',['To make them recoverable','To store them in plain text','To reduce risk if the database leaks','To avoid validating passwords'],2,'A password hash helps protect credentials if stored data is exposed.'],
  ['Which Express method registers a handler for a GET route?',['app.fetch()','app.get()','app.read()','app.routeGet()'],1,'app.get() registers a GET route handler.'],
  ['Which HTTP method is normally used to create a resource?',['GET','POST','DELETE','HEAD'],1,'POST is commonly used to create a resource.'],
  ['Which hook adds state to a React function component?',['useRef','useMemo','useState','useId'],2,'useState lets a function component store state.'],
  ['MongoDB stores records as what?',['Rows','Documents','Sheets','Nodes'],1,'MongoDB stores data as BSON documents.'],
  ['In Express, what passes control to the next middleware?',['next()','skip()','done()','pass()'],0,'Calling next() passes control to the next middleware function.'],
  ['Node.js runs JavaScript on which engine?',['SpiderMonkey','Chakra','V8','JavaScriptCore'],2,'Node.js uses the V8 JavaScript engine.'],
  ['Which status code means Unauthorized?',['200','301','401','500'],2,'401 indicates the request lacks valid authentication credentials.'],
  ['What helps React identify items in a rendered list?',['id attribute','key prop','ref','index.js'],1,'The key prop helps React track list elements across renders.'],
  ['Which of these is a password-hashing library commonly used in Node.js?',['Base64','bcrypt','UTF-8','gzip'],1,'bcrypt is designed for password hashing.'],
  ['What does JWT stand for?',['Java Web Tool','JSON Web Token','JS Write Type','Joint Web Transfer'],1,'JWT stands for JSON Web Token.'],
  ['Which array method returns a new array by transforming each item?',['forEach','push','map','splice'],2,'map creates a new array from the return value for each item.']
];
try {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in server/.env first.');
  await mongoose.connect(process.env.MONGODB_URI);
  const email = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'ChangeThisAdminPassword123!';
  const existing = await User.findOne({ email });
  if (existing) { existing.role = 'admin'; if (process.env.ADMIN_PASSWORD) existing.passwordHash = await bcrypt.hash(password, 12); await existing.save(); }
  else await User.create({ name: process.env.ADMIN_NAME || 'Infinity Admin', email, passwordHash: await bcrypt.hash(password, 12), role: 'admin' });
  if (await Question.countDocuments() === 0) await Question.insertMany(demoQuestions.map(([text, options, correctIndex, explanation]) => ({ text, options, correctIndex, explanation })));
  console.log(`Admin ready: ${email}. Change the seeded password before deployment.`);
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
