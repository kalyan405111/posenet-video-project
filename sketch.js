let video;
let poseNet;
let poses = [];

function setup() {
  // PoseNet canvas (right side)
  let canvas = createCanvas(640, 480);
  canvas.parent("poseBox");

  // Normal video (left side)
  video = createVideo("sample.mp4");
  video.size(640, 480);
  video.parent("videoBox");
  video.attribute("controls", "");
  video.attribute("playsinline", "");

  // Load PoseNet
  poseNet = ml5.poseNet(video, () => {
    console.log("PoseNet model loaded");
  });

  poseNet.on("pose", results => {
    poses = results;
  });
}

function draw() {
  background(0);

  // show video on PoseNet side
  image(video, 0, 0);

  drawKeypoints();
  drawSkeleton();
}

function drawKeypoints() {
  for (let i = 0; i < poses.length; i++) {
    let pose = poses[i].pose;

    for (let j = 0; j < pose.keypoints.length; j++) {
      let kp = pose.keypoints[j];

      if (kp.score > 0.5) {
        fill(255, 0, 0);
        noStroke();
        circle(kp.position.x, kp.position.y, 10);
      }
    }
  }
}

function drawSkeleton() {
  for (let i = 0; i < poses.length; i++) {
    let skeleton = poses[i].skeleton;

    for (let j = 0; j < skeleton.length; j++) {
      let a = skeleton[j][0];
      let b = skeleton[j][1];

      stroke(0, 255, 0);
      strokeWeight(2);
      line(
        a.position.x,
        a.position.y,
        b.position.x,
        b.position.y
      );
    }
  }
}
