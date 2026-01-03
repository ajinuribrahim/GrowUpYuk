const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const multer = require('multer');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const OPENAPI_PATH = path.join(__dirname, 'openapi.yaml');
if(fs.existsSync(OPENAPI_PATH)){
  const doc = YAML.load(OPENAPI_PATH);
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(doc));
}

// simple in-memory store for demo (replace with Postgres queries)
let ORDERS = {}, PROJECTS = {}, DELIVERABLES = {};

// storage for uploads (demo)
const upload = multer({ dest: path.join(__dirname, 'uploads/') });

const JWT_SECRET = process.env.JWT_SECRET || 'replace-me';

// Auth (demo)
app.post('/api/auth/login', (req,res)=>{
  const {email, password} = req.body;
  // demo: accept any email, return jwt
  const user = {id: 'u1', email, role: 'client'};
  const token = jwt.sign(user, JWT_SECRET, {expiresIn: '8h'});
  res.json({token, user});
});

// Checkout - create order & return demo payment url
app.post('/api/checkout', (req,res)=>{
  const { packageId, name } = req.body;
  const id = 'ord_' + Date.now();
  ORDERS[id] = {id, packageId, name, status:'pending', amount:1000};
  const paymentUrl = (process.env.FRONTEND_BASE || 'http://localhost:3000') + '/?paidOrder=' + id;
  res.json({orderId:id, paymentUrl});
});

// Webhook simulation - payment success
app.post('/api/webhooks/payment', (req,res)=>{
  const {orderId, provider, status} = req.body;
  if(!ORDERS[orderId]) return res.status(404).json({error:'order not found'});
  ORDERS[orderId].status = status;
  // create project when paid
  if(status === 'paid'){
    const pid = 'proj_' + Date.now();
    PROJECTS[pid] = {id:pid, orderId:orderId, title:'Project for '+ORDERS[orderId].name, status:'onboarding', deliverables:[]};
    ORDERS[orderId].projectId = pid;
  }
  res.json({ok:true});
});

// get projects (demo)
app.get('/api/projects', (req,res)=>{
  res.json(Object.values(PROJECTS));
});

app.get('/api/projects/:id', (req,res)=>{
  const p = PROJECTS[req.params.id];
  if(!p) return res.status(404).json({error:'project not found'});
  res.json(p);
});

// onboarding submit (demo) - populate project brief
app.post('/api/projects/:id/onboarding', (req,res)=>{
  const p = PROJECTS[req.params.id];
  if(!p) return res.status(404).json({error:'project not found'});
  p.brief = req.body.brief || '';
  p.status = 'active';
  res.json({ok:true, project:p});
});

// deliverable upload (version)
app.post('/api/deliverables/:id/versions', upload.single('file'), (req,res)=>{
  const d = DELIVERABLES[req.params.id];
  if(!d) return res.status(404).json({error:'deliverable not found'});
  const versionId = 'v_' + Date.now();
  const v = {id:versionId, file: req.file ? req.file.path : null, caption: req.body.caption, uploader:req.body.uploader};
  d.versions = d.versions || [];
  d.versions.push(v);
  res.json({ok:true, version:v});
});

// create deliverable (team)
app.post('/api/deliverables', (req,res)=>{
  const id = 'd_' + Date.now();
  const d = {id, projectId: req.body.projectId, title: req.body.title, status:'draft', versions:[]};
  DELIVERABLES[id] = d;
  if(PROJECTS[req.body.projectId]) PROJECTS[req.body.projectId].deliverables.push(d);
  res.json(d);
});

// approve deliverable (client)
app.post('/api/deliverables/:id/approve', (req,res)=>{
  const d = DELIVERABLES[req.params.id];
  if(!d) return res.status(404).json({error:'deliverable not found'});
  d.status = 'approved';
  res.json({ok:true, deliverable:d});
});

// basic notifications endpoint (demo)
app.get('/api/notifications', (req,res)=>{
  res.json([]);
});

// serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('API server listening on', PORT));
