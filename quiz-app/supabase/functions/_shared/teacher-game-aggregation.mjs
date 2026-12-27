// Used by the authenticated teacher endpoint and isolated local previews.
export async function aggregateGameStats(db, units) {
  const students = new Map(), teacherLevels = [];
  for (const unit of units) {
    const { data, error } = await db.from(`${unit.id}_game_profiles`)
      .select('student_id,state,students!inner(name, class_name, student_no)');
    if (error) throw new Error(`Could not load ${unit.title} results.`);
    const key = id => `${unit.id}:${id}`;
    teacherLevels.push(...unit.levels.map(level => ({
      id: key(level.id), title: `${unit.title} · ${level.title}`,
      questions: level.questions.map(q => ({
        id: q.id, type: q.type,
        prompt: (q.prompt || `${q.name}, ${q.substance}${q.state ? `(${q.state})` : ''}`)
          + (q.steps ? '\n' + q.steps.map(step => step.replace(/\{\{(\d+)\}\}/g, '($1) ____')).join('\n') : '')
          + (q.ice ? '\n' + ['Row | ' + q.ice.headers.join(' | '), ...q.ice.rows.map(row => row.label + ' | ' + row.cells.map(cell => typeof cell === 'object' ? '____' : cell).join(' | '))].join('\n') : ''),
        display: q.display ?? q.correct ?? q.answer ?? '',
      })),
    })));
    for (const row of data ?? []) {
      const profile = unit.restore(row.state);
      let player = students.get(row.student_id);
      if (!player) {
        player = { student: row.students, nickname: '', records: {}, history: [] };
        students.set(row.student_id, player);
      }
      if (profile.name && !player.nickname) player.nickname = profile.name;
      for (const [id, record] of Object.entries(profile.records ?? {})) player.records[key(id)] = record;
      for (const h of profile.history ?? []) {
        const level = unit.levels.find(l => l.id === h.levelId);
        const index = h.questionId ? level?.questions.findIndex(q => q.id === h.questionId) : h.index;
        if (!level || !Number.isInteger(index) || index < 0 || index >= level.questions.length) continue;
        player.history.push({ ...h, levelId: key(h.levelId), index });
      }
    }
  }
  return { levels: teacherLevels, students: [...students.values()] };
}
