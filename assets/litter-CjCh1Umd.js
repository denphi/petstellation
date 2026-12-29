const e=`
  /** One thing may lie in each cell of a net with \`many\` cells for every metre, and \`some\` of all cells have one. Gives how much of it is here, -1 to 1 for its dark and bright side, its own number, and the shade behind it. */
  vec4 litter(vec2 p, float many, float some, float long_, vec2 sun){
    vec2 g = p * many, i = floor(g); float own = h21(i + 2.0);
    if (h21(i + 9.0) > some) return vec4(0.0);
    float size = (0.10 + 0.13 * h21(i + 4.0)) / sqrt(long_) * (long_ > 3.0 ? 0.62 : 1.0), t = 6.283 * own, c = cos(t), s = sin(t), room = max(0.0, 0.42 - size * sqrt(long_) * (long_ > 3.0 ? 2.6 : 1.3));
    vec2 d = fract(g) - 0.5 - 2.0 * room * (h22(i) - 0.5), q = vec2(d.x * c - d.y * s, d.x * s + d.y * c); if (long_ > 3.0) q.y += 0.05 * sin(q.x * 9.0 + own * 40.0);
    q.y *= long_; float r = length(q / (long_ > 3.0 ? vec2(long_ * 0.55, 1.0) : vec2(1.0))) / size, side = clamp(dot(d, sun) / size * (long_ > 3.0 ? 3.0 : 1.0), -1.0, 1.0);
    return vec4(smoothstep(1.0, 0.84, r), side, own, smoothstep(1.75, 0.6, r + 0.8 * max(0.0, side)));
  }`;export{e as L};
