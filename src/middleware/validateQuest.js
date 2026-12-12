const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['todo', 'in_progress', 'completed'];

function checkFields(body, requireAll) {
  const errors = [];
  const { title, description, priority, assignee, status } = body;

  if (requireAll || title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3 || title.trim().length > 100) {
      errors.push('title 3 ile 100 karakter arasında bir metin olmalı');
    }
  }
  if (description !== undefined && (typeof description !== 'string' || description.length > 500)) {
    errors.push('description en fazla 500 karakterlik bir metin olmalı');
  }
  if (requireAll || priority !== undefined) {
    if (!PRIORITIES.includes(priority)) {
      errors.push(`priority şunlardan biri olmalı: ${PRIORITIES.join(', ')}`);
    }
  }
  if (requireAll || assignee !== undefined) {
    if (typeof assignee !== 'string' || assignee.trim().length < 2 || assignee.trim().length > 50) {
      errors.push('assignee 2 ile 50 karakter arasında bir metin olmalı');
    }
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push(`status şunlardan biri olmalı: ${STATUSES.join(', ')}`);
  }
  return errors;
}

function respond(errors, res, next) {
  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Geçersiz veri', errors });
  }
  next();
}

// POST: zorunlu alanların hepsi gelmeli
function validateCreate(req, res, next) {
  respond(checkFields(req.body || {}, true), res, next);
}

// PUT: en az bir alan gelmeli, gelen alanlar geçerli olmalı
function validateUpdate(req, res, next) {
  const body = req.body || {};
  const allowed = ['title', 'description', 'priority', 'assignee', 'status'];
  if (!allowed.some((key) => body[key] !== undefined)) {
    return res.status(400).json({
      success: false,
      message: 'Güncellemek için en az bir alan gönder',
      errors: [`Geçerli alanlar: ${allowed.join(', ')}`],
    });
  }
  respond(checkFields(body, false), res, next);
}

module.exports = { validateCreate, validateUpdate, PRIORITIES, STATUSES };
