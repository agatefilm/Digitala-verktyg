BEGIN{n=0}
{lines[++n]=$0}
END{
  lead=""
  for(i=1;i<=n;i++) if(lines[i] ~ ("<h2>Inlämning " num " ·")) {
    if(match(lines[i+1], /<p class="lead">[^<]*<\/p>/)) { lead=substr(lines[i+1], RSTART, RLENGTH); sub(/^<p class="lead">/,"",lead); sub(/<\/p>$/,"",lead) }
  }
  skipLead=0
  for(i=1;i<=n;i++){
    line=lines[i]
    if(line ~ /<div class="hero">/){
      gsub(/<h1>Checkpoint [A-D]<\/h1>/, "<h1>Inlämning " num " · " titel "</h1>", line)
      gsub(/<\/div><h1>/, " · INLÄMNING " num "</div><h1>", line)
      if(lead!="") sub(/<p class="lead">[^<]*<\/p>/, "<p class=\"lead\">" lead "</p>", line)
      print line
      print "<div class=\"wrap\"><p class=\"btnrow\"><a class=\"btn full\" href=\"#\" data-canvas=\"checkpoint_" letter "\">Starta Checkpoint " letter " i Canvas →</a></p></div>"
      next
    }
    if(line ~ /<title>/){
      gsub(/Checkpoint [A-D] \+ Inlämning [123]/, "Inlämning " num " · " titel, line)
      print line; next
    }
    if(line ~ ("<h2>Inlämning " num " ·")){ skipLead=1; next }
    if(skipLead && line ~ /<p class="lead">/){ skipLead=0; next }
    if(line ~ /<div><a href="#" data-canvas="checkpoint_[a-d]">Starta Checkpoint/) gsub(/<div><a href="#" data-canvas="checkpoint_[a-d]">Starta Checkpoint [A-D]<\/a><\/div>/, "", line)
    if(line ~ /<div><div><strong>/){
      if(line ~ /<strong>Frågor<\/strong>/) print "<h2>Checkpoint " letter "</h2>"
      gsub(/<div><div><strong>/, "<div class=\"grid\"><div class=\"card\"><strong class=\"titel\">", line)
      gsub(/<\/div><div><strong>/, "</div><div class=\"card\"><strong class=\"titel\">", line)
      gsub(/<\/strong><br>/, "</strong><p>", line)
      if(line ~ /<br>/) gsub(/<\/div>/, "</p></div>", line)
      sub(/<\/p><\/div>$/, "</div>", line)
      print line; next
    }
    if(line ~ /^<div class="pager">/){
      print "<div class=\"wrap\"><p class=\"btnrow\"><a class=\"btn full\" href=\"#\" data-canvas=\"inlamning_" num "\">Lämna in Inlämning " num " i Canvas →</a></p></div>"
    }
    print line
  }
}
