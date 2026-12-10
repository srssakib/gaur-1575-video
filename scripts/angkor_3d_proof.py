"""
Peculiar Artefact — Angkor Wat 3D proof scene
An original, stylized interpretive reconstruction for a first render test.
Run:
  blender -b -t 6 --python scripts/angkor_3d_proof.py
Output:
  videos/angkor-wat/angkor-3d-proof.png
"""
import bpy, math, os
from mathutils import Vector

# Reset scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.materials, bpy.data.curves, bpy.data.meshes, bpy.data.cameras, bpy.data.lights):
    pass

def mat(name, color, metallic=0.0, roughness=0.7):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    bs = m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*color, 1)
    bs.inputs["Metallic"].default_value = metallic
    bs.inputs["Roughness"].default_value = roughness
    return m

stone = mat("Warm sandstone", (0.43, 0.30, 0.18))
edge = mat("Weathered carved stone", (0.28, 0.19, 0.12))
water = mat("Moat water", (0.025, 0.085, 0.105), 0.28, 0.22)
ground = mat("Jungle earth", (0.055, 0.075, 0.045))
gold = mat("Dawn highlights", (0.8, 0.42, 0.12), 0.25, 0.38)

def cube(name, loc, scale, material, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object
    o.name = name
    o.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material)
    if bevel:
        mod = o.modifiers.new("Soft worn edges", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        o.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    return o

def cylinder(name, loc, radius, depth, material, vertices=32, radius2=None):
    if radius2 is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc)
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=vertices, radius1=radius, radius2=radius2, depth=depth, location=loc)
    o = bpy.context.object
    o.name = name
    o.data.materials.append(material)
    bevel = o.modifiers.new("Stone edge bevel", "BEVEL")
    bevel.width = 0.06
    bevel.segments = 2
    o.modifiers.new("Weighted normals", "WEIGHTED_NORMAL")
    return o

# Ground and reflecting moat
cube("Forest floor", (0, 0, -0.8), (100, 100, 1), ground)
cube("Outer moat", (0, -2, -0.22), (62, 28, 0.25), water)
cube("Temple island", (0, 3, 0.0), (37, 30, 1.0), stone, 0.22)

# Long ceremonial causeway
cube("Causeway", (0, -10, 0.62), (5.2, 19, 0.8), stone, 0.12)
for side in (-1, 1):
    for y in range(-18, -1, 2):
        cube("Causeway balustrade", (side*2.8, y, 1.05), (0.32, 1.8, 0.65), edge, 0.08)
        cylinder("Naga balustrade post", (side*2.8, y-0.8, 1.52), 0.22, 0.7, stone, 12, 0.08)

# Main raised temple terraces
for i, (w, d, z, h) in enumerate([(23, 18, 1.0, 1.2), (18, 14, 2.0, 1.0), (13, 10, 3.0, 1.0)]):
    cube("Terrace tier %d" % i, (0, 4, z), (w, d, h), stone, 0.14)
    cube("Terrace cornice %d" % i, (0, 4, z+h/2), (w+0.35, d+0.35, 0.22), edge, 0.05)

# Main galleries and inner sanctuary
cube("Central sanctuary base", (0, 4, 4.0), (8.8, 7.5, 1.4), edge, 0.12)
cube("Central sanctuary wall", (0, 4, 5.0), (7.4, 6.2, 2.0), stone, 0.08)
cube("Sanctuary upper cornice", (0, 4, 6.1), (8.1, 6.8, 0.35), edge, 0.06)

# Repeated gallery columns and dark door recesses
for y in (1.0, 7.0):
    for x in range(-3, 4):
        cylinder("Gallery column", (x, y, 4.95), 0.16, 1.75, edge, 16)
for x in (-3.7, 3.7):
    for y in range(2, 7):
        cylinder("Side gallery column", (x, y, 4.95), 0.14, 1.75, edge, 16)
cube("Shadowed sanctuary entrance", (0, 0.88, 4.85), (1.6, 0.12, 1.8), edge)

# Five lotus-bud towers, built from receding stone tiers and tapered crown
def tower(name, x, y, base_z, height):
    # square stepped mass
    for j in range(4):
        width = 2.45 - j*0.43
        z = base_z + 0.35 + j*0.58
        cube(name+" stepped crown", (x, y, z), (width, width, 0.72), stone, 0.12)
        cube(name+" carved band", (x, y, z+0.36), (width+0.18, width+0.18, 0.12), edge, 0.035)
    start = base_z + 2.65
    cylinder(name+" lotus neck", (x, y, start+0.25), 0.72, 0.55, edge, 24, 0.5)
    cylinder(name+" tapering lotus spire", (x, y, start+1.25), 0.62, 1.65, stone, 24, 0.12)
    cylinder(name+" finial", (x, y, start+2.18), 0.15, 0.45, gold, 16, 0.015)
    # subtle vertical ribs
    for a in range(8):
        ang = a*math.tau/8
        px, py = x+1.0*math.cos(ang), y+1.0*math.sin(ang)
        cylinder(name+" vertical pilaster", (px, py, base_z+1.2), 0.055, 1.7, edge, 8)

tower("Central lotus tower", 0, 4, 6.15, 9)
for x, y in [(-5.2, 0.8), (5.2, 0.8), (-5.2, 7.2), (5.2, 7.2)]:
    tower("Corner lotus tower", x, y, 3.0, 7)

# Distant tree line silhouettes
for i in range(28):
    x = -31 + i*2.3
    y = 17 + (i % 3)*1.2
    h = 5 + (i % 5)*1.2
    cylinder("Distant jungle trunk", (x, y, h/2-0.2), 0.22, h, ground, 8)
    bpy.ops.mesh.primitive_cone_add(vertices=9, radius1=2.0+(i%3)*0.3, radius2=0.1, depth=4.5, location=(x, y, h+1.0))
    bpy.context.object.name = "Jungle canopy"
    bpy.context.object.data.materials.append(ground)

# Camera
bpy.ops.object.camera_add(location=(25, -43, 19))
cam = bpy.context.object
cam.name = "Cinematic establishing camera"
target = Vector((0, 3, 5))
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.lens = 42
bpy.context.scene.camera = cam

# Sunrise lighting
bpy.ops.object.light_add(type='SUN', location=(-20, -25, 28))
sun = bpy.context.object
sun.name = "Low golden sunrise"
sun.data.energy = 2.2
sun.rotation_euler = (math.radians(28), math.radians(-24), math.radians(-28))
sun.data.angle = math.radians(8)

bpy.ops.object.light_add(type='AREA', location=(2, -12, 15))
fill = bpy.context.object
fill.name = "Soft sky fill"
fill.data.energy = 1800
fill.data.shape = 'DISK'
fill.data.size = 18
fill.rotation_euler = (math.radians(24), 0, 0)

world = bpy.data.worlds.new("Blue dawn atmosphere") if not bpy.data.worlds else bpy.data.worlds[0]
bpy.context.scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.025, 0.055, 0.09, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.45

# Render configuration: deliberately modest for the first local hardware test
scene = bpy.context.scene
available_engines = {item.identifier for item in scene.render.bl_rna.properties['engine'].enum_items}
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in available_engines else 'BLENDER_EEVEE'
scene.eevee.taa_render_samples = 48
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'AgX'
scene.render.filepath = os.path.abspath("videos/angkor-wat/angkor-3d-proof.png")
os.makedirs(os.path.dirname(scene.render.filepath), exist_ok=True)
scene.camera.data.dof.use_dof = True
scene.camera.data.dof.focus_object = bpy.data.objects.get("Central sanctuary wall")
scene.camera.data.dof.aperture_fstop = 8.0
scene.render.image_settings.compression = 20
bpy.ops.render.render(write_still=True)
print("ANGKOR_3D_PROOF_RENDERED=" + scene.render.filepath)
