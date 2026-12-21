"""Generate every low-poly model for Ho Ho Hobo and export each as a GLB.

Run headless:  blender --background --python blender/make_models.py
Optionally pass names to build a subset:  ... --python blender/make_models.py -- santa tree

Conventions (Blender space): Z is up, models face -Y (the glTF exporter turns
that into +Y up / +Z forward for three.js). 1 unit is about 1 metre; Santa is
about 1.6 tall. Parts that animate are separate objects whose origin sits on
their pivot (hips, shoulders, neck), named so the game can find them.
"""

import math
import os
import random
import sys

import bpy
from mathutils import Matrix, Vector, noise

OUT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "models"))

# Shared palette, sRGB hex. Material names are stable: the game recolours some by name.
PALETTE = {
    "SantaRed": "#d62f3a",
    "Fur": "#f7f3ec",
    "Skin": "#f5c6a5",
    "Cheek": "#f08f8f",
    "Black": "#2a2433",
    "Gold": "#f2c14e",
    "Patch": "#8b6a4a",
    "PaperBag": "#c9a46c",
    "Sack": "#a88c5e",
    "Twine": "#6e5a3a",
    "BinBag": "#2b2f38",
    "CosyA": "#e46f8f",
    "CosyB": "#f4d46c",
    "BubbleWrap": "#cfe6f2",
    "Quilt": "#6f9fd8",
    "QuiltB": "#e98a6b",
    "Tarp": "#3d7ad6",
    "PatchB": "#5f8fb4",
    "Boot": "#3b2f2f",
    "Wood": "#8a5a3b",
    "WoodDark": "#5e3b27",
    "Pine": "#2f7d5b",
    "PineLight": "#3f9a6e",
    "Snow": "#eef5fb",
    "Snow2": "#dbe8f4",
    "Snow3": "#c9dcee",
    "Grass": "#a9cf9a",
    "Ice": "#9fd3e6",
    "Stone": "#8d93a3",
    "StoneDark": "#6c7283",
    "Cardboard": "#c79a62",
    "CardboardDark": "#a87d4a",
    "Newspaper": "#d9d6cc",
    "Wall": "#e8a87c",
    "Roof": "#b5485d",
    "Door": "#6b4a3a",
    "Window": "#ffd77a",
    "Metal": "#9aa3ad",
    "MetalDark": "#5d6670",
    "Present": "#4f9fd6",
    "Ribbon": "#ffd34e",
    "Shop": "#8e6cc4",
    "Depot": "#3f8f6b",
    "Awning": "#ef6f6c",
    "Mug": "#f2f2f2",
    "Cocoa": "#6b3e26",
    "Reindeer": "#9b6a43",
    "ReindeerLight": "#d8b48a",
    "Antler": "#efe0c4",
    "Bag": "#5b7fc4",
    "BagInner": "#f0c75e",
    "Carrot": "#f08a24",
    "CanRed": "#d8434e",
    "Cat": "#e8913a",
    "CatDark": "#b5652a",
    "FolkCoat": "#4f8fd6",
    "FolkHat": "#d8434e",
    "FolkScarf": "#f2d36b",
    "FolkTrousers": "#5a4a6e",
    "Recycle": "#3f9a6e",
    "RecycleDark": "#2b6e4e",
    "Underpants": "#fdf6ee",
    "ElfGreen": "#3fa34d",
    "ElfRed": "#e0464f",
    "Felt": "#2e7d4f",
    "Card": "#fbfbf7",
    "CardBack": "#c8344a",
    "SignBoard": "#f2e3c4",
    "PaperRed": "#d8434e",
    "PaperGreen": "#3fa34d",
    "PaperBlue": "#4f8fd6",
    "Belt": "#3a3540",
    "Hole": "#1d3b52",
    "Poster": "#fbf7ea",
    "Peel": "#f2d24e",
    "Wrapper": "#e86a8a",
    "Soggy": "#7d6243",
    "Rope": "#c9b48a",
}
EMISSIVE = {"Window": 1.5, "Flame": 4.0, "FlameCore": 5.0, "Ember": 2.0}
PALETTE.update({"Flame": "#ff8a2a", "FlameCore": "#ffe066", "Ember": "#ff5a2a"})


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(h):
    h = h.lstrip("#")
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))


def material(name):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True  # deprecated (always on) in newer Blender
    except Exception:
        pass
    nodes = m.node_tree.nodes
    bsdf = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        bsdf = nodes.new("ShaderNodeBsdfPrincipled")
        out = next((n for n in nodes if n.type == "OUTPUT_MATERIAL"), None) or nodes.new("ShaderNodeOutputMaterial")
        m.node_tree.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    col = (*hex_to_linear(PALETTE[name]), 1.0)
    bsdf.inputs["Base Color"].default_value = col
    bsdf.inputs["Roughness"].default_value = 0.85
    bsdf.inputs["Metallic"].default_value = 0.3 if name in ("Gold", "Metal") else 0.0
    if name in EMISSIVE:
        bsdf.inputs["Emission Color"].default_value = col
        bsdf.inputs["Emission Strength"].default_value = EMISSIVE[name]
    m.diffuse_color = col
    return m


PRIMS = {
    "cube": lambda kw: bpy.ops.mesh.primitive_cube_add(size=kw.pop("size", 1.0)),
    "cyl": lambda kw: bpy.ops.mesh.primitive_cylinder_add(
        vertices=kw.pop("v", 8), radius=kw.pop("r", 0.5), depth=kw.pop("d", 1.0)),
    "cone": lambda kw: bpy.ops.mesh.primitive_cone_add(
        vertices=kw.pop("v", 8), radius1=kw.pop("r1", 0.5), radius2=kw.pop("r2", 0.0), depth=kw.pop("d", 1.0)),
    "sphere": lambda kw: bpy.ops.mesh.primitive_uv_sphere_add(
        segments=kw.pop("seg", 10), ring_count=kw.pop("rings", 6), radius=kw.pop("r", 0.5)),
    "ico": lambda kw: bpy.ops.mesh.primitive_ico_sphere_add(
        subdivisions=kw.pop("sub", 1), radius=kw.pop("r", 0.5)),
    "torus": lambda kw: bpy.ops.mesh.primitive_torus_add(
        major_radius=kw.pop("R", 0.5), minor_radius=kw.pop("r", 0.1),
        major_segments=kw.pop("seg", 12), minor_segments=kw.pop("mseg", 6)),
}


def add(kind, mat, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), jitter=0.0, **kw):
    """Add a primitive with one material. rot is in degrees."""
    PRIMS[kind](kw)
    assert not kw, f"unused args {kw}"
    o = bpy.context.active_object
    o.location = loc
    o.rotation_euler = tuple(math.radians(a) for a in rot)
    o.scale = scale if isinstance(scale, (tuple, list)) else (scale, scale, scale)
    o.data.materials.append(material(mat))
    if jitter:
        for v in o.data.vertices:
            v.co += Vector((random.uniform(-jitter, jitter) for _ in range(3)))
    return o


def join(objs, name, pivot=(0, 0, 0)):
    """Merge objects into one mesh named `name` whose origin sits at `pivot`."""
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    o.data.name = name
    o.data.transform(o.matrix_world)
    o.matrix_world = Matrix.Identity(4)
    o.data.transform(Matrix.Translation(-Vector(pivot)))
    o.location = pivot
    return o


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    random.seed(7)


def export(name):
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_apply=True)
    print(f"[models] wrote {path}")


# --------------------------------------------------------------------------- characters

def attach(child, parent):
    """Parent `child` to `parent`; both must already share the same pivot (origin)."""
    child.parent = parent
    child.matrix_parent_inverse = Matrix.Identity(4)
    child.location = (0, 0, 0)


def santa():
    """Bare Santa in heart-print underpants, with every clothing piece as a separate child node
    (BootL/R, PantsL/R, Coat, SleeveL/R, Underpants) so the game can show what he has bought back."""
    legs = {}
    for side, nm in ((-1, "L"), (1, "R")):
        x = 0.14 * side
        pivot = (x, 0, 0.55)
        leg = join([
            add("cyl", "Skin", loc=(x, 0, 0.33), v=7, r=0.092, d=0.44),
            add("cube", "Skin", loc=(x, -0.04, 0.06), scale=(0.17, 0.27, 0.12)),
            add("ico", "Skin", loc=(x, 0, 0.34), sub=1, r=0.1, scale=(1, 1, 0.6)),  # knobbly knee
        ], "Leg" + nm, pivot=pivot)
        pants = join([add("cyl", "SantaRed", loc=(x, 0, 0.37), v=7, r=0.112, d=0.38)], "Pants" + nm, pivot=pivot)
        boot = join([
            add("cube", "Boot", loc=(x, -0.05, 0.1), scale=(0.24, 0.34, 0.2)),
            add("cyl", "Fur", loc=(x, 0, 0.21), v=7, r=0.13, d=0.07),
        ], "Boot" + nm, pivot=pivot)
        # Junk-tier clothes: paper bags on the feet, potato-sack trousers.
        paper = join([
            add("cube", "PaperBag", loc=(x, -0.04, 0.12), scale=(0.25, 0.35, 0.25), jitter=0.02),
            add("cyl", "PaperBag", loc=(x, 0, 0.26), v=7, r=0.12, d=0.05, jitter=0.02),
            add("cube", "Twine", loc=(x, -0.04, 0.2), scale=(0.26, 0.36, 0.02)),
        ], "Paper" + nm, pivot=pivot)
        sack = join([
            add("cyl", "Sack", loc=(x, 0, 0.38), v=7, r=0.118, d=0.38, jitter=0.012),
            add("cyl", "Twine", loc=(x, 0, 0.21), v=7, r=0.12, d=0.03),
        ], "Sack" + nm, pivot=pivot)
        attach(pants, leg)
        attach(boot, leg)
        attach(paper, leg)
        attach(sack, leg)
        legs[nm] = leg

    # Bare torso: a little round, with a belly button and heart-print underpants.
    torso = add("cone", "Skin", loc=(0, 0, 0.85), v=9, r1=0.37, r2=0.27, d=0.62)
    tummy = add("sphere", "Skin", loc=(0, -0.06, 0.8), seg=9, rings=6, r=0.31)
    button = add("ico", "Cheek", loc=(0, -0.37, 0.8), sub=1, r=0.025)
    chest = [add("ico", "Fur", loc=(0.07 * s, -0.27, 1.0 + 0.03 * s), sub=1, r=0.035) for s in (-1, 0, 1)]
    pants = add("cyl", "Underpants", loc=(0, -0.01, 0.6), v=10, r=0.39, d=0.2, scale=(1, 1.06, 1))
    hearts = []
    for i in range(9):
        a = math.radians(-150 + i * 30)
        hearts.append(add("ico", "SantaRed", loc=(math.cos(a) * 0.405, math.sin(a) * 0.43, 0.6 + (0.04 if i % 2 else -0.04)),
                          sub=1, r=0.03))
    waistband = add("cyl", "Fur", loc=(0, -0.01, 0.7), v=10, r=0.395, d=0.035, scale=(1, 1.06, 1))
    body = join([torso, tummy, button, *chest], "Body")
    attach(join([pants, *hearts, waistband], "Underpants"), body)

    coat = join([
        add("cone", "SantaRed", loc=(0, 0, 0.85), v=9, r1=0.43, r2=0.3, d=0.64),
        add("sphere", "SantaRed", loc=(0, -0.08, 0.78), seg=9, rings=6, r=0.35),
        add("cyl", "Fur", loc=(0, 0, 0.55), v=9, r=0.45, d=0.1),
        add("cyl", "Black", loc=(0, -0.01, 0.8), v=9, r=0.41, d=0.09, scale=(1, 1.1, 1)),
        add("cube", "Gold", loc=(0, -0.44, 0.8), scale=(0.15, 0.05, 0.12)),
        add("cube", "Black", loc=(0, -0.46, 0.8), scale=(0.07, 0.02, 0.05)),
        add("torus", "Fur", loc=(0, 0, 1.16), R=0.25, r=0.07, seg=10, mseg=5),
        # Patches: even bought back, the coat has seen better days.
        add("cube", "Patch", loc=(0.27, -0.25, 0.98), rot=(0, 0, 45), scale=(0.13, 0.03, 0.12)),
        add("cube", "PatchB", loc=(-0.21, -0.33, 0.62), rot=(0, 0, -30), scale=(0.1, 0.03, 0.09)),
    ], "Coat")
    attach(coat, body)

    # Bin-bag poncho with a hole for the head and a knotted drawstring.
    poncho = join([
        add("cone", "BinBag", loc=(0, 0, 0.84), v=9, r1=0.5, r2=0.24, d=0.72, jitter=0.025),
        add("torus", "BinBag", loc=(0, 0, 1.18), R=0.22, r=0.05, seg=9, mseg=4),
        add("ico", "Twine", loc=(0.05, -0.27, 1.13), sub=1, r=0.04),
        add("cube", "Twine", loc=(0.06, -0.3, 1.02), rot=(0, 10, 0), scale=(0.02, 0.02, 0.16)),
    ], "Poncho")
    attach(poncho, body)

    for side, nm in ((-1, "L"), (1, "R")):
        x = 0.36 * side
        pivot = (x, 0, 1.1)
        arm = join([
            add("cyl", "Skin", loc=(x + 0.04 * side, 0, 0.92), rot=(0, -12 * side, 0), v=7, r=0.07, d=0.42),
            add("ico", "Skin", loc=(x + 0.09 * side, 0, 0.64), sub=1, r=0.085),
        ], "Arm" + nm, pivot=pivot)
        sleeve = join([
            add("cyl", "SantaRed", loc=(x + 0.04 * side, 0, 0.93), rot=(0, -12 * side, 0), v=7, r=0.088, d=0.42),
            add("cyl", "Fur", loc=(x + 0.08 * side, 0, 0.72), rot=(0, -12 * side, 0), v=7, r=0.1, d=0.06),
        ], "Sleeve" + nm, pivot=pivot)
        attach(sleeve, arm)

    head = add("sphere", "Skin", loc=(0, 0, 1.4), seg=10, rings=7, r=0.25)
    beard = add("cone", "Fur", loc=(0, -0.1, 1.23), rot=(-12, 0, 0), v=8, r1=0.04, r2=0.27, d=0.36)
    beard_top = add("sphere", "Fur", loc=(0, -0.06, 1.33), seg=8, rings=5, r=0.24, scale=(1, 0.85, 0.75))
    nose = add("ico", "Cheek", loc=(0, -0.26, 1.42), sub=1, r=0.065)
    eyes = [add("ico", "Black", loc=(0.09 * s, -0.215, 1.5), sub=1, r=0.045) for s in (-1, 1)]
    cheeks = [add("ico", "Cheek", loc=(0.15 * s, -0.18, 1.41), sub=1, r=0.05, scale=(1, 0.6, 0.8)) for s in (-1, 1)]
    stache = [add("ico", "Fur", loc=(0.08 * s, -0.25, 1.36), rot=(0, 15 * s, 0), sub=1, r=0.07, scale=(1.5, 0.7, 0.6))
              for s in (-1, 1)]
    brows = [add("cube", "Fur", loc=(0.09 * s, -0.23, 1.56), rot=(0, -10 * s, 0), scale=(0.09, 0.03, 0.025))
             for s in (-1, 1)]
    hair = add("sphere", "Fur", loc=(0, 0.05, 1.42), seg=10, rings=6, r=0.26, scale=(1.02, 1, 0.9))
    bald = add("sphere", "Skin", loc=(0, -0.01, 1.5), seg=10, rings=6, r=0.235)
    head_node = join([head, beard, beard_top, nose, *eyes, *cheeks, *stache, *brows, hair, bald], "Head", pivot=(0, 0, 1.15))

    # A knitted tea cosy, worn as a hat (spout hole and all).
    cosy = [add("sphere", "CosyA", loc=(0, 0.02, 1.55), seg=10, rings=6, r=0.28, scale=(1, 1, 0.72))]
    for i, z in enumerate((1.5, 1.6, 1.69)):
        cosy.append(add("torus", "CosyB", loc=(0, 0.02, z), R=0.27 - i * 0.06 - (0.02 if i == 2 else 0), r=0.025, seg=10, mseg=4))
    cosy.append(add("ico", "CosyB", loc=(0, 0.02, 1.78), sub=1, r=0.07))
    cosy.append(add("cyl", "Black", loc=(0.27, 0.02, 1.52), rot=(0, 90, 0), v=7, r=0.06, d=0.04))
    attach(join(cosy, "Cosy", pivot=(0, 0, 1.15)), head_node)


def elf():
    """A smug little poker-playing elf. Animated parts: Head (neck pivot), ArmL/ArmR (shoulders)."""
    parts = []
    for s in (-1, 1):
        parts.append(add("cyl", "ElfGreen", loc=(0.09 * s, 0, 0.2), v=6, r=0.06, d=0.36))
        parts.append(add("cone", "ElfRed", loc=(0.09 * s, -0.1, 0.04), rot=(-80, 0, 0), v=6, r1=0.07, r2=0.01, d=0.3))
        parts.append(add("ico", "Gold", loc=(0.09 * s, -0.25, 0.08), sub=1, r=0.025))
    parts += [
        add("cone", "ElfGreen", loc=(0, 0, 0.58), v=8, r1=0.27, r2=0.17, d=0.46),
        add("cyl", "Black", loc=(0, 0, 0.46), v=8, r=0.255, d=0.06),
        add("cube", "Gold", loc=(0, -0.26, 0.46), scale=(0.1, 0.03, 0.08)),
        add("cone", "ElfRed", loc=(0, 0, 0.83), v=8, r1=0.24, r2=0.12, d=0.08),
    ]
    for i in range(8):  # zig-zag collar
        a = i / 8 * math.tau
        parts.append(add("cone", "ElfRed", loc=(math.cos(a) * 0.19, math.sin(a) * 0.19, 0.78), rot=(180, 0, 0), v=4,
                         r1=0.05, r2=0, d=0.1))
    join(parts, "ElfBody")

    head = [
        add("sphere", "Skin", loc=(0, 0, 1.02), seg=10, rings=7, r=0.21),
        add("ico", "Black", loc=(-0.075, -0.18, 1.05), sub=1, r=0.03),
        add("ico", "Black", loc=(0.075, -0.18, 1.05), sub=1, r=0.03),
        add("ico", "Cheek", loc=(-0.12, -0.15, 0.98), sub=1, r=0.04, scale=(1, 0.6, 0.8)),
        add("ico", "Cheek", loc=(0.12, -0.15, 0.98), sub=1, r=0.04, scale=(1, 0.6, 0.8)),
        add("ico", "Cheek", loc=(0, -0.21, 1.0), sub=1, r=0.035),
        add("cube", "Black", loc=(0.02, -0.195, 0.93), rot=(0, -12, 0), scale=(0.09, 0.02, 0.015)),  # smirk
        add("cube", "Black", loc=(-0.07, -0.19, 1.1), rot=(0, 15, 0), scale=(0.06, 0.02, 0.015)),  # sly brows
        add("cube", "Black", loc=(0.07, -0.19, 1.1), rot=(0, -15, 0), scale=(0.06, 0.02, 0.015)),
        add("torus", "ElfRed", loc=(0, 0, 1.15), R=0.19, r=0.045, seg=10, mseg=4),
        add("cone", "ElfGreen", loc=(0.05, 0.05, 1.38), rot=(-15, 25, 0), v=8, r1=0.2, r2=0.02, d=0.5),
        add("ico", "ElfRed", loc=(0.16, 0.13, 1.6), sub=1, r=0.055),
    ]
    for s in (-1, 1):
        head.append(add("cone", "Skin", loc=(0.24 * s, 0, 1.05), rot=(0, 75 * s, 0), v=5, r1=0.06, r2=0, d=0.2))
    join(head, "Head", pivot=(0, 0, 0.84))

    for s, nm in ((-1, "ArmL"), (1, "ArmR")):
        x = 0.22 * s
        arm = [
            add("cyl", "ElfGreen", loc=(x + 0.02 * s, 0, 0.6), rot=(0, -10 * s, 0), v=6, r=0.05, d=0.3),
            add("ico", "Skin", loc=(x + 0.04 * s, 0, 0.44), sub=1, r=0.05),
        ]
        if s == 1:  # a fanned hand of cards
            for i, a in enumerate((-20, 0, 20)):
                arm.append(add("cube", "Card", loc=(x + 0.04 + i * 0.012, -0.03, 0.38), rot=(0, a, 0), scale=(0.08, 0.008, 0.11)))
        join(arm, nm, pivot=(x, 0, 0.72))


def poker_table():
    parts = [
        add("cyl", "Felt", loc=(0, 0, 0.72), v=16, r=0.95, d=0.06),
        add("torus", "Wood", loc=(0, 0, 0.74), R=0.95, r=0.06, seg=16, mseg=5),
        add("cyl", "WoodDark", loc=(0, 0, 0.36), v=8, r=0.1, d=0.7),
        add("cyl", "WoodDark", loc=(0, 0, 0.03), v=8, r=0.42, d=0.06),
    ]
    chip_colors = ["ElfRed", "Bag", "Fur", "Gold"]
    for i, (x, y) in enumerate(((-0.45, 0.35), (0.45, 0.35), (0.0, 0.55), (-0.3, -0.5), (0.35, -0.45), (0.6, 0.0))):
        for h in range(2 + i % 3):
            parts.append(add("cyl", chip_colors[(i + h) % 4], loc=(x, y, 0.765 + h * 0.022), v=10, r=0.05, d=0.02))
    for x, y, a in ((-0.15, 0.25, 10), (0.1, 0.3, -15), (-0.05, -0.3, 30)):
        parts.append(add("cube", "CardBack", loc=(x, y, 0.756), rot=(0, 0, a), scale=(0.11, 0.16, 0.006)))
    join(parts, "PokerTable")


def clothes_pile():
    """Santa's outfit, folded and lost in the pot."""
    parts = [
        add("cube", "Boot", loc=(-0.12, 0, 0.08), scale=(0.2, 0.32, 0.16)),
        add("cube", "Boot", loc=(0.12, 0.02, 0.08), rot=(0, 0, 10), scale=(0.2, 0.32, 0.16)),
        add("cube", "SantaRed", loc=(0, 0, 0.21), rot=(0, 0, 4), scale=(0.55, 0.42, 0.1)),
        add("cube", "SantaRed", loc=(0, 0, 0.31), rot=(0, 0, -6), scale=(0.6, 0.45, 0.1)),
        add("cube", "Fur", loc=(0, -0.2, 0.31), rot=(0, 0, -6), scale=(0.6, 0.06, 0.11)),
        add("cube", "Black", loc=(0, 0.02, 0.37), rot=(0, 0, -6), scale=(0.6, 0.08, 0.02)),
        add("cube", "Gold", loc=(0, 0.02, 0.38), rot=(0, 0, -6), scale=(0.1, 0.1, 0.02)),
    ]
    join(parts, "Clothes")


def santa_hat():
    # Built in Santa's world space; the game parents it to Head and offsets by the neck pivot.
    brim = add("torus", "Fur", loc=(0, 0.02, 1.6), rot=(-8, 0, 0), R=0.23, r=0.065, seg=12, mseg=5)
    cone = add("cone", "SantaRed", loc=(0.04, 0.06, 1.83), rot=(-10, 18, 0), v=9, r1=0.24, r2=0.03, d=0.48)
    pom = add("ico", "Fur", loc=(0.12, 0.1, 2.06), sub=1, r=0.08)
    join([brim, cone, pom], "Hat")


def reindeer():
    body = add("sphere", "Reindeer", loc=(0, 0, 0.85), seg=10, rings=6, r=0.45, scale=(0.75, 1.3, 0.75))
    belly = add("sphere", "ReindeerLight", loc=(0, 0, 0.75), seg=8, rings=5, r=0.36, scale=(0.7, 1.15, 0.6))
    legs = []
    for x in (-0.18, 0.18):
        for y in (-0.35, 0.35):
            legs.append(add("cyl", "Reindeer", loc=(x, y, 0.35), v=6, r=0.07, d=0.6))
            legs.append(add("cyl", "Black", loc=(x, y, 0.06), v=6, r=0.08, d=0.12))
    neck = add("cyl", "Reindeer", loc=(0, -0.55, 1.2), rot=(-35, 0, 0), v=7, r=0.14, d=0.5)
    head = add("sphere", "Reindeer", loc=(0, -0.72, 1.45), seg=9, rings=6, r=0.22, scale=(0.9, 1.2, 0.9))
    snout = add("sphere", "ReindeerLight", loc=(0, -0.92, 1.4), seg=8, rings=5, r=0.13)
    nose = add("ico", "Black", loc=(0, -1.04, 1.42), sub=1, r=0.05)
    eyes = [add("ico", "Black", loc=(0.1 * s, -0.86, 1.52), sub=1, r=0.03) for s in (-1, 1)]
    ears = [add("cone", "Reindeer", loc=(0.2 * s, -0.66, 1.58), rot=(0, 70 * s, 0), v=5, r1=0.06, r2=0, d=0.18)
            for s in (-1, 1)]
    antlers = []
    for s in (-1, 1):
        antlers.append(add("cyl", "Antler", loc=(0.12 * s, -0.66, 1.78), rot=(0, 25 * s, 0), v=5, r=0.025, d=0.36))
        antlers.append(add("cyl", "Antler", loc=(0.24 * s, -0.66, 1.92), rot=(0, 70 * s, 0), v=5, r=0.02, d=0.2))
        antlers.append(add("cyl", "Antler", loc=(0.17 * s, -0.72, 1.9), rot=(-30, 0, 0), v=5, r=0.02, d=0.16))
    tail = add("ico", "ReindeerLight", loc=(0, 0.6, 1.0), sub=1, r=0.09)
    harness = add("torus", "SantaRed", loc=(0, -0.38, 0.92), rot=(90, 0, 0), R=0.32, r=0.04, seg=10, mseg=4,
                  scale=(1, 1, 1))
    bell = add("ico", "Gold", loc=(0, -0.62, 0.95), sub=1, r=0.06)
    join([body, belly, *legs, neck, head, snout, nose, *eyes, *ears, *antlers, tail, harness, bell], "Reindeer")


# --------------------------------------------------------------------------- props

def sleigh():
    base = add("cube", "SantaRed", loc=(0, 0.05, 0.45), scale=(0.9, 1.4, 0.3))
    back = add("cube", "SantaRed", loc=(0, 0.62, 0.75), rot=(-10, 0, 0), scale=(0.9, 0.25, 0.55))
    front = add("cube", "SantaRed", loc=(0, -0.62, 0.6), rot=(25, 0, 0), scale=(0.9, 0.2, 0.35))
    trim = add("cube", "Gold", loc=(0, 0.05, 0.62), scale=(0.94, 1.44, 0.05))
    seat = add("cube", "Fur", loc=(0, 0.35, 0.63), scale=(0.8, 0.45, 0.08))
    parts = [base, back, front, trim, seat]
    for x in (-0.42, 0.42):
        parts.append(add("cube", "Gold", loc=(x, 0.0, 0.08), scale=(0.07, 1.8, 0.06)))
        parts.append(add("torus", "Gold", loc=(x, -0.9, 0.22), rot=(0, 90, 0), R=0.15, r=0.035, seg=8, mseg=4))
        for y in (-0.4, 0.45):
            parts.append(add("cyl", "Gold", loc=(x, y, 0.22), v=5, r=0.03, d=0.28))
    join(parts, "Sleigh")


def sleeping_bag():
    bag = add("cube", "Bag", loc=(0, 0, 0.13), scale=(0.75, 1.7, 0.24), jitter=0.02)
    fold = add("cube", "BagInner", loc=(0, -0.62, 0.27), rot=(8, 0, 0), scale=(0.76, 0.35, 0.06))
    pillow = add("cube", "Fur", loc=(0, -0.68, 0.3), scale=(0.5, 0.3, 0.12), jitter=0.02)
    join([bag, fold, pillow], "SleepingBag")


def box_bed():
    # Santa's current home: an old cardboard box with a newspaper blanket.
    parts = [
        add("cube", "Cardboard", loc=(0, 0, 0.03), scale=(1.0, 1.9, 0.06)),
        add("cube", "Cardboard", loc=(-0.5, 0, 0.35), scale=(0.05, 1.9, 0.7)),
        add("cube", "Cardboard", loc=(0.5, 0, 0.35), scale=(0.05, 1.9, 0.7)),
        add("cube", "CardboardDark", loc=(0, 0.95, 0.35), scale=(1.0, 0.05, 0.7)),
        add("cube", "Cardboard", loc=(0, 0.3, 0.72), scale=(1.04, 1.3, 0.05)),
        add("cube", "CardboardDark", loc=(0.38, -0.72, 0.62), rot=(0, -50, 0), scale=(0.5, 0.5, 0.04)),
        add("cube", "Newspaper", loc=(0, -0.2, 0.1), rot=(0, 0, 4), scale=(0.8, 0.9, 0.04), jitter=0.02),
        add("cube", "Black", loc=(0.15, -0.3, 0.125), rot=(0, 0, 4), scale=(0.4, 0.06, 0.01)),
        add("cube", "Black", loc=(-0.1, -0.1, 0.125), rot=(0, 0, 4), scale=(0.3, 0.05, 0.01)),
    ]
    box = join(parts, "BoxBed")

    # Upgrades the game shows once bought. Each is big enough to read from the camera:
    # bubble wrap round the outside, a quilt spilling out of the door, a tarp roof on poles.
    lining = [
        add("cube", "BubbleWrap", loc=(-0.56, 0.02, 0.37), scale=(0.07, 1.86, 0.74), jitter=0.015),
        add("cube", "BubbleWrap", loc=(0.56, 0.02, 0.37), scale=(0.07, 1.86, 0.74), jitter=0.015),
        add("cube", "BubbleWrap", loc=(0, 1.0, 0.37), scale=(1.18, 0.07, 0.74), jitter=0.015),
        add("cube", "BubbleWrap", loc=(0, 0.3, 0.77), scale=(1.16, 1.36, 0.06), jitter=0.015),
        add("cube", "Twine", loc=(0, 0.3, 0.45), scale=(1.22, 0.04, 0.05)),
        add("cube", "Twine", loc=(0, -0.4, 0.45), scale=(1.22, 0.04, 0.05)),
    ]
    for i in range(20):
        side = -1 if i % 2 else 1
        lining.append(add("ico", "Fur", loc=(side * 0.6, -0.8 + (i // 2) * 0.18, 0.18 + (i % 4) * 0.15), sub=1, r=0.035))
    attach(join(lining, "Lining"), box)
    quilt = [
        add("cube", "Quilt", loc=(0, 0.15, 0.15), rot=(0, 0, -3), scale=(0.88, 1.3, 0.08), jitter=0.025),
        # Spilling out over the front edge onto the snow.
        add("cube", "Quilt", loc=(0.05, -0.85, 0.1), rot=(-25, 0, 6), scale=(0.8, 0.5, 0.07), jitter=0.03),
        add("cube", "Quilt", loc=(0.1, -1.2, 0.04), rot=(-5, 0, 10), scale=(0.75, 0.4, 0.06), jitter=0.03),
    ]
    for i in range(6):
        quilt.append(add("cube", "QuiltB", loc=(-0.22 + (i % 2) * 0.44, -0.3 + (i // 2) * 0.44, 0.196),
                         rot=(0, 0, -3), scale=(0.4, 0.4, 0.01)))
    for x in (-0.12, 0.22):
        quilt.append(add("cube", "QuiltB", loc=(x, -1.2, 0.075), rot=(-5, 0, 10), scale=(0.3, 0.3, 0.01)))
    attach(join(quilt, "Quilt"), box)
    # Tarp: a pitched roof on four poles, guy ropes to stones, snow along the ridge.
    ridge = 1.35
    tarp = []
    for sx in (-1, 1):
        a = math.atan2(ridge - 0.55, 0.8)
        tarp.append(add("cube", "Tarp", loc=(sx * 0.42, 0.15, (ridge + 0.55) / 2), rot=(0, sx * math.degrees(a), 0),
                        scale=(math.hypot(0.8, ridge - 0.55) + 0.1, 2.5, 0.03), jitter=0.02))
        tarp.append(add("cube", "Snow", loc=(sx * 0.3, 0.15, (ridge + 0.55) / 2 + 0.22), rot=(0, sx * math.degrees(a), 0),
                        scale=(0.45, 2.4, 0.05), jitter=0.02))
        for y in (-1.05, 1.35):
            tarp.append(add("cyl", "WoodDark", loc=(sx * 0.82, y, 0.3), v=5, r=0.03, d=0.6))
            tarp.append(add("cyl", "Rope", loc=(sx * 1.0, y, 0.28), rot=(0, sx * 50, 0), v=4, r=0.01, d=0.5))
            tarp.append(add("ico", "Stone", loc=(sx * 1.18, y, 0.08), sub=1, r=0.1, jitter=0.02))
    for y in (-1.05, 1.35):
        tarp.append(add("cyl", "WoodDark", loc=(0, y, ridge / 2), v=5, r=0.035, d=ridge))
    tarp.append(add("cyl", "WoodDark", loc=(0, 0.15, ridge), rot=(90, 0, 0), v=5, r=0.03, d=2.5))
    attach(join(tarp, "Tarp"), box)


def snow_drift():
    """Snow piled over Santa's box overnight (it's a child of the box, so it uses the box's frame)."""
    parts = [add("sphere", "Snow", loc=(0, 0.05, 0.25), seg=12, rings=7, r=1.0, scale=(0.78, 1.25, 0.72), jitter=0.06)]
    for x, y, r in ((0.45, -0.75, 0.3), (-0.4, 0.6, 0.32), (0.15, 1.05, 0.28), (-0.45, -0.8, 0.26), (0.42, 0.45, 0.28)):
        parts.append(add("ico", "Snow2", loc=(x * 0.9, y * 0.95, 0.06), sub=2, r=r, scale=(1, 1, 0.7), jitter=0.04))
    join(parts, "SnowDrift")


def soggy_flaps():
    """Two sagging, wet cardboard flaps, carried to the fire to dry."""
    parts = [
        add("cube", "Soggy", loc=(0, 0, 0.0), rot=(0, 0, 8), scale=(0.7, 0.05, 0.55), jitter=0.03),
        add("cube", "Soggy", loc=(0.05, -0.04, -0.06), rot=(0, 0, -6), scale=(0.65, 0.05, 0.5), jitter=0.03),
    ]
    for i in range(5):
        parts.append(add("ico", "Hole", loc=(-0.25 + i * 0.12, -0.04, -0.3 - (i % 2) * 0.05), sub=1, r=0.025))
    join(parts, "SoggyFlaps")


def campfire():
    stones = []
    for i in range(9):
        a = i / 9 * math.tau
        stones.append(add("ico", random.choice(["Stone", "StoneDark"]), loc=(math.cos(a) * 0.55, math.sin(a) * 0.55, 0.08),
                          sub=1, r=0.13, scale=(1, 1, 0.7), jitter=0.025))
    logs = [
        add("cyl", "Wood", loc=(0, 0, 0.12), rot=(0, 80, 30), v=6, r=0.08, d=0.8),
        add("cyl", "WoodDark", loc=(0, 0, 0.15), rot=(0, 80, -40), v=6, r=0.08, d=0.8),
        add("cyl", "Wood", loc=(0, 0, 0.19), rot=(0, 80, 95), v=6, r=0.07, d=0.7),
    ]
    embers = add("ico", "Ember", loc=(0, 0, 0.1), sub=1, r=0.22, scale=(1, 1, 0.35))
    join([*stones, *logs, embers], "FirePit")
    outer = add("cone", "Flame", loc=(0, 0, 0.5), v=6, r1=0.3, r2=0, d=0.75, jitter=0.03)
    inner = add("cone", "FlameCore", loc=(0, 0, 0.42), rot=(0, 0, 30), v=5, r1=0.17, r2=0, d=0.5)
    join([outer, inner], "Flame", pivot=(0, 0, 0.15))

    # Shelter upgrade: a crinkly tin-foil reflector bouncing heat back (shown once bought).
    panels = []
    for i in range(5):
        ang = math.radians(-50 + i * 25)
        panels.append(add("cube", "Metal", loc=(math.sin(ang) * 0.95, math.cos(ang) * 0.95, 0.42),
                          rot=(0, 0, -math.degrees(ang)), scale=(0.42, 0.03, 0.8), jitter=0.02))
    for i in (0, 4):
        ang = math.radians(-50 + i * 25)
        panels.append(add("cyl", "WoodDark", loc=(math.sin(ang) * 1.0, math.cos(ang) * 1.0, 0.45), v=5, r=0.035, d=0.9))
    join(panels, "Reflector")


def sticks():
    parts = [
        add("cyl", "Wood", loc=(0, 0, 0.05), rot=(0, 90, 20), v=5, r=0.04, d=0.7),
        add("cyl", "WoodDark", loc=(0.05, 0.05, 0.08), rot=(0, 90, -25), v=5, r=0.035, d=0.6),
        add("cyl", "Wood", loc=(-0.05, 0.02, 0.11), rot=(0, 90, 70), v=5, r=0.035, d=0.55),
    ]
    join(parts, "Sticks")


def present():
    box = add("cube", "Present", loc=(0, 0, 0.2), scale=(0.4, 0.4, 0.4))
    lid = add("cube", "Present", loc=(0, 0, 0.42), scale=(0.44, 0.44, 0.08))
    r1 = add("cube", "Ribbon", loc=(0, 0, 0.23), scale=(0.08, 0.45, 0.47))
    r2 = add("cube", "Ribbon", loc=(0, 0, 0.23), scale=(0.45, 0.08, 0.47))
    bows = [add("torus", "Ribbon", loc=(0.07 * s, 0, 0.52), rot=(90, 0, 30 * s), R=0.08, r=0.025, seg=8, mseg=4)
            for s in (-1, 1)]
    join([box, lid, r1, r2, *bows], "Present")


def trash_bin():
    can = add("cyl", "Metal", loc=(0, 0, 0.4), v=9, r=0.3, d=0.8)
    rim = add("cyl", "MetalDark", loc=(0, 0, 0.78), v=9, r=0.32, d=0.05)
    bands = [add("cyl", "MetalDark", loc=(0, 0, z), v=9, r=0.305, d=0.04) for z in (0.25, 0.55)]
    lid = add("cone", "Metal", loc=(0.05, 0.03, 0.86), rot=(8, 6, 0), v=9, r1=0.33, r2=0.05, d=0.12)
    handle = add("torus", "MetalDark", loc=(0.06, 0.04, 0.93), rot=(90, 0, 0), R=0.07, r=0.02, seg=6, mseg=4)
    fish = add("cone", "Stone", loc=(-0.2, -0.18, 0.84), rot=(0, 80, 30), v=4, r1=0.06, r2=0.0, d=0.18)
    join([can, rim, *bands, lid, handle, fish], "Bin")


# --------------------------------------------------------------------------- nature

def pine_tree():
    trunk = add("cyl", "WoodDark", loc=(0, 0, 0.4), v=6, r=0.15, d=0.8)
    tiers = []
    for i, (z, r, d) in enumerate(((1.0, 1.0, 1.1), (1.6, 0.78, 0.95), (2.15, 0.55, 0.8))):
        tiers.append(add("cone", "Pine" if i % 2 == 0 else "PineLight", loc=(0, 0, z), rot=(0, 0, i * 20), v=7,
                         r1=r, r2=0, d=d, jitter=0.04))
        tiers.append(add("cone", "Snow", loc=(0, 0, z + d * 0.22), rot=(0, 0, i * 20), v=7, r1=r * 0.58, r2=0,
                         d=d * 0.56, jitter=0.02))
    join([trunk, *tiers], "Tree")


def rock():
    r = add("ico", "Stone", sub=1, r=0.6, scale=(1.2, 1, 0.8), jitter=0.12, loc=(0, 0, 0.25))
    cap = add("ico", "Snow", sub=1, r=0.42, scale=(1.1, 0.9, 0.35), jitter=0.05, loc=(0.05, 0, 0.6))
    join([r, cap], "Rock")


def bush():
    parts = [add("ico", "Pine" if i % 2 else "PineLight", loc=(x, y, 0.3), sub=1, r=rr, jitter=0.05)
             for i, (x, y, rr) in enumerate(((0, 0, 0.45), (0.35, 0.1, 0.32), (-0.3, -0.1, 0.34)))]
    parts.append(add("ico", "Snow", loc=(0, 0, 0.62), sub=1, r=0.28, scale=(1.2, 1, 0.4)))
    parts += [add("ico", "SantaRed", loc=(x, -0.38, z), sub=1, r=0.05) for x, z in ((0.1, 0.35), (-0.15, 0.25), (0.3, 0.3))]
    join(parts, "Bush")


def snowman():
    parts = [
        add("sphere", "Snow", loc=(0, 0, 0.4), seg=10, rings=7, r=0.45),
        add("sphere", "Snow", loc=(0, 0, 1.0), seg=10, rings=7, r=0.32),
        add("sphere", "Snow", loc=(0, 0, 1.45), seg=10, rings=7, r=0.22),
        add("cone", "Carrot", loc=(0, -0.3, 1.45), rot=(90, 0, 0), v=6, r1=0.05, r2=0, d=0.22),
        add("cyl", "Black", loc=(0, 0, 1.7), v=8, r=0.15, d=0.22),
        add("cyl", "Black", loc=(0, 0, 1.6), v=8, r=0.24, d=0.03),
        add("torus", "SantaRed", loc=(0, 0, 1.26), R=0.2, r=0.05, seg=10, mseg=4),
        add("cube", "SantaRed", loc=(0.12, -0.2, 1.1), rot=(0, 20, 0), scale=(0.08, 0.04, 0.3)),
        add("cyl", "WoodDark", loc=(0.45, 0, 1.15), rot=(0, 60, 0), v=4, r=0.025, d=0.5),
        add("cyl", "WoodDark", loc=(-0.45, 0, 1.15), rot=(0, -60, 0), v=4, r=0.025, d=0.5),
    ]
    parts += [add("ico", "Black", loc=(0.08 * s, -0.19, 1.52), sub=1, r=0.03) for s in (-1, 1)]
    parts += [add("ico", "Black", loc=(0, -0.3, z), sub=1, r=0.035) for z in (0.95, 1.05)]
    join(parts, "Snowman")


# --------------------------------------------------------------------------- buildings

def house_shell(wall, w=2.2, d=2.0, h=1.6, roof="Roof"):
    parts = [
        add("cube", wall, loc=(0, 0, h / 2), scale=(w, d, h)),
        # Gable roof: a rotated square prism.
        add("cyl", roof, loc=(0, 0, h + 0.05), rot=(90, 0, 0), v=4, r=w * 0.6, d=d + 0.4, scale=(1, 0.62, 1)),
        add("cyl", "Snow", loc=(0, 0, h + 0.18), rot=(90, 0, 0), v=4, r=w * 0.5, d=d + 0.44, scale=(1, 0.5, 1)),
        add("cube", "Door", loc=(0, -d / 2 - 0.01, 0.5), scale=(0.5, 0.06, 1.0)),
        add("ico", "Gold", loc=(0.15, -d / 2 - 0.06, 0.5), sub=1, r=0.04),
        add("cube", "Snow", loc=(0, 0, 0.04), scale=(w + 0.3, d + 0.3, 0.08)),
    ]
    for x in (-w * 0.3, w * 0.3):
        parts.append(add("cube", "Window", loc=(x, -d / 2 - 0.01, 1.0), scale=(0.4, 0.05, 0.4)))
        parts.append(add("cube", "WoodDark", loc=(x, -d / 2 - 0.03, 1.0), scale=(0.46, 0.03, 0.06)))
    return parts


def house():
    parts = house_shell("Wall")
    parts.append(add("cube", "Stone", loc=(0.6, 0.4, 2.0), scale=(0.3, 0.3, 0.8)))
    parts.append(add("cube", "Snow", loc=(0.6, 0.4, 2.42), scale=(0.34, 0.34, 0.06)))
    # Mailbox out front: the delivery target.
    parts.append(add("cyl", "WoodDark", loc=(1.0, -1.6, 0.45), v=5, r=0.05, d=0.9))
    parts.append(add("cube", "Present", loc=(1.0, -1.6, 0.95), scale=(0.28, 0.42, 0.24)))
    parts.append(add("cube", "SantaRed", loc=(1.16, -1.55, 1.05), scale=(0.03, 0.05, 0.22)))
    join(parts, "House")


def cabin():
    # Santa's old home, the final buy-back.
    parts = house_shell("Wood", w=2.8, d=2.4, h=1.8)
    for z in (0.3, 0.7, 1.1, 1.5):
        parts.append(add("cyl", "WoodDark", loc=(0, -1.22, z), rot=(0, 90, 0), v=6, r=0.06, d=2.9))
    parts.append(add("cube", "Stone", loc=(-0.8, 0.5, 2.3), scale=(0.4, 0.4, 0.9)))
    parts.append(add("torus", "Pine", loc=(0, -1.3, 1.55), rot=(90, 0, 0), R=0.25, r=0.07, seg=10, mseg=5))
    parts.append(add("ico", "SantaRed", loc=(0, -1.36, 1.32), sub=1, r=0.06))
    parts.append(add("cube", "SantaRed", loc=(0, -1.25, 0.98), scale=(1.2, 0.05, 0.14)))
    join(parts, "Cabin")


def pawn_shop():
    parts = house_shell("Shop", w=2.8, d=2.4, h=2.0, roof="Black")
    parts.append(add("cube", "WoodDark", loc=(0, -1.25, 2.3), scale=(1.6, 0.08, 0.5)))
    parts.append(add("cube", "Gold", loc=(0, -1.3, 2.3), scale=(1.4, 0.04, 0.36)))
    # Three hanging gold balls: the classic pawnbroker sign.
    parts.append(add("cyl", "MetalDark", loc=(1.35, -1.5, 2.2), rot=(90, 0, 0), v=5, r=0.03, d=0.6))
    for x, z in ((1.25, 1.9), (1.45, 1.9), (1.35, 1.72)):
        parts.append(add("ico", "Gold", loc=(x, -1.75, z), sub=2, r=0.1))
    join(parts, "PawnShop")


def depot():
    parts = house_shell("Depot", w=3.0, d=2.4, h=1.9)
    parts.append(add("cube", "Fur", loc=(0, -1.25, 1.55), scale=(1.4, 0.05, 0.3)))
    # Big present on the roof shows what the depot is for.
    parts.append(add("cube", "SantaRed", loc=(0, 0, 3.0), rot=(0, 0, 15), scale=(0.8, 0.8, 0.8)))
    parts.append(add("cube", "Ribbon", loc=(0, 0, 3.0), rot=(0, 0, 15), scale=(0.16, 0.84, 0.84)))
    parts.append(add("cube", "Ribbon", loc=(0, 0, 3.0), rot=(0, 0, 15), scale=(0.84, 0.16, 0.84)))
    for x in (-0.95, 1.0):
        parts.append(add("cube", "Present", loc=(x, -1.5, 0.22), rot=(0, 0, x * 20), scale=(0.4, 0.4, 0.4)))
    join(parts, "Depot")


def food_stand():
    parts = [
        add("cube", "Wood", loc=(0, 0, 0.5), scale=(1.8, 0.9, 1.0)),
        add("cube", "WoodDark", loc=(0, -0.05, 1.03), scale=(1.95, 1.05, 0.08)),
    ]
    for x in (-0.85, 0.85):
        for y in (-0.4, 0.4):
            parts.append(add("cyl", "WoodDark", loc=(x, y, 1.5), v=5, r=0.04, d=1.0))
    for i in range(6):
        parts.append(add("cube", "Awning" if i % 2 == 0 else "Fur", loc=(-0.83 + i * 0.333, -0.15, 2.05),
                         rot=(18, 0, 0), scale=(0.333, 1.3, 0.06)))
    for x in (-0.5, 0.0, 0.5):
        parts.append(add("cyl", "Mug", loc=(x, -0.25, 1.15), v=8, r=0.1, d=0.2))
        parts.append(add("cyl", "Cocoa", loc=(x, -0.25, 1.25), v=8, r=0.085, d=0.02))
    parts.append(add("cyl", "CardboardDark", loc=(0.75, -0.1, 1.1), v=10, r=0.18, d=0.06))
    join(parts, "FoodStand")


def townsfolk():
    """A friendly elf out for a stroll: the people Santa begs from.
    Animated parts: LegL/LegR (hips), ArmL/ArmR (shoulders), Head (neck). FolkCoat/FolkHat/FolkScarf get tinted."""
    for s_, nm in ((-1, "LegL"), (1, "LegR")):
        x = 0.09 * s_
        join([
            add("cyl", "FolkTrousers", loc=(x, 0, 0.21), v=6, r=0.06, d=0.32),
            add("cube", "Boot", loc=(x, -0.04, 0.05), scale=(0.11, 0.18, 0.09)),
        ], nm, pivot=(x, 0, 0.38))
    body = [
        add("cone", "FolkCoat", loc=(0, 0, 0.58), v=8, r1=0.27, r2=0.17, d=0.46),
        add("cyl", "Black", loc=(0, 0, 0.46), v=8, r=0.255, d=0.06),
        add("cube", "Gold", loc=(0, -0.26, 0.46), scale=(0.1, 0.03, 0.08)),
        add("torus", "FolkScarf", loc=(0, 0, 0.8), R=0.15, r=0.06, seg=10, mseg=5),
        add("cube", "FolkScarf", loc=(0.08, -0.17, 0.66), rot=(10, 0, -8), scale=(0.08, 0.03, 0.24)),
    ]
    for i in range(3):
        body.append(add("ico", "Fur", loc=(0, -0.24 + i * 0.01, 0.56 + i * 0.09), sub=1, r=0.025))
    join(body, "Body")
    head = [
        add("sphere", "Skin", loc=(0, 0, 1.02), seg=10, rings=7, r=0.21),
        add("ico", "Black", loc=(-0.075, -0.18, 1.06), sub=1, r=0.03),
        add("ico", "Black", loc=(0.075, -0.18, 1.06), sub=1, r=0.03),
        add("ico", "Cheek", loc=(-0.12, -0.15, 0.98), sub=1, r=0.045, scale=(1, 0.6, 0.8)),
        add("ico", "Cheek", loc=(0.12, -0.15, 0.98), sub=1, r=0.045, scale=(1, 0.6, 0.8)),
        add("ico", "Cheek", loc=(0, -0.21, 1.0), sub=1, r=0.035),
        add("torus", "Black", loc=(0, -0.17, 0.95), rot=(80, 0, 0), R=0.05, r=0.012, seg=8, mseg=3),  # smile
        add("torus", "Fur", loc=(0, 0, 1.15), R=0.19, r=0.05, seg=10, mseg=4),
        add("cone", "FolkHat", loc=(-0.03, 0.06, 1.38), rot=(-20, -15, 0), v=8, r1=0.2, r2=0.02, d=0.48),
        add("ico", "Fur", loc=(-0.1, 0.17, 1.6), sub=1, r=0.06),
    ]
    smile = head[6]
    for v in smile.data.vertices:  # keep only the lower half of the ring: a smile
        if v.co.y > 0:
            v.co.y = 0
    for s_ in (-1, 1):
        head.append(add("cone", "Skin", loc=(0.24 * s_, 0, 1.05), rot=(0, 75 * s_, 0), v=5, r1=0.06, r2=0, d=0.2))
    join(head, "Head", pivot=(0, 0, 0.84))
    for s_, nm in ((-1, "ArmL"), (1, "ArmR")):
        x = 0.22 * s_
        join([
            add("cyl", "FolkCoat", loc=(x + 0.02 * s_, 0, 0.6), rot=(0, -10 * s_, 0), v=6, r=0.05, d=0.3),
            add("ico", "FolkScarf", loc=(x + 0.04 * s_, 0, 0.44), sub=1, r=0.055),  # mittens
        ], nm, pivot=(x, 0, 0.72))


# --------------------------------------------------------------------------- odd jobs

def can():
    """A dented soda can lying in the snow, worth a coin at the recycler."""
    yaw = math.radians(20)
    axis = Vector((math.sin(yaw), -math.cos(yaw), 0))  # the can lies along this direction
    body = add("cyl", "CanRed", loc=(0, 0, 0.065), rot=(90, 0, 20), v=8, r=0.065, d=0.2, jitter=0.008)
    ends = [add("cyl", "Metal", loc=tuple(axis * 0.102 * s + Vector((0, 0, 0.065))), rot=(90, 0, 20), v=8, r=0.058, d=0.012)
            for s in (-1, 1)]
    stripe = add("cyl", "Fur", loc=(0, 0, 0.065), rot=(90, 0, 20), v=8, r=0.067, d=0.04)
    join([body, *ends, stripe], "Can")


def recycler():
    """Recycle-o-matic: feed it cans, get coins."""
    parts = [
        add("cube", "Recycle", loc=(0, 0, 0.8), scale=(1.1, 0.8, 1.6)),
        add("cube", "RecycleDark", loc=(0, 0, 1.64), scale=(1.2, 0.9, 0.1)),
        add("cube", "Black", loc=(0, -0.41, 1.1), scale=(0.5, 0.04, 0.12)),  # can slot
        add("cube", "Window", loc=(0.3, -0.41, 0.75), scale=(0.25, 0.04, 0.18)),  # little screen
        add("cube", "MetalDark", loc=(-0.2, -0.42, 0.4), scale=(0.45, 0.06, 0.2)),  # coin tray
        add("ico", "Gold", loc=(-0.25, -0.45, 0.45), sub=1, r=0.04),
        add("ico", "Gold", loc=(-0.12, -0.45, 0.44), sub=1, r=0.04),
        add("cube", "Snow", loc=(0, 0, 1.72), scale=(1.15, 0.85, 0.06)),
    ]
    # A three-arrow recycling sign made of little bent bars.
    for i in range(3):
        a = math.radians(90 + i * 120)
        parts.append(add("cube", "Fur", loc=(math.cos(a) * 0.12, -0.42, 1.37 + math.sin(a) * 0.12),
                         rot=(0, -math.degrees(a) + 90, 0), scale=(0.16, 0.03, 0.05)))
    join(parts, "Recycler")


def bench():
    parts = [
        add("cube", "Wood", loc=(0, 0, 0.45), scale=(1.6, 0.45, 0.07)),
        add("cube", "Wood", loc=(0, 0.22, 0.78), rot=(-12, 0, 0), scale=(1.6, 0.06, 0.32)),
        add("cube", "Snow", loc=(0, -0.02, 0.5), scale=(1.5, 0.38, 0.04)),
    ]
    for x in (-0.7, 0.7):
        parts.append(add("cube", "MetalDark", loc=(x, 0, 0.22), scale=(0.06, 0.42, 0.44)))
        parts.append(add("cube", "MetalDark", loc=(x, 0.22, 0.6), rot=(-12, 0, 0), scale=(0.06, 0.05, 0.5)))
    join(parts, "Bench")


def lamp_post():
    parts = [
        add("cyl", "MetalDark", loc=(0, 0, 1.25), v=6, r=0.06, d=2.5),
        add("cyl", "MetalDark", loc=(0, 0, 0.08), v=6, r=0.16, d=0.16),
        add("cone", "MetalDark", loc=(0, 0, 2.75), v=6, r1=0.26, r2=0.08, d=0.2),
        add("ico", "Window", loc=(0, 0, 2.58), sub=1, r=0.16),
        add("torus", "SantaRed", loc=(0, 0, 2.0), R=0.12, r=0.04, seg=8, mseg=4),
        add("cone", "Pine", loc=(0, 0, 1.95), rot=(180, 0, 0), v=6, r1=0.16, r2=0, d=0.25),
    ]
    join(parts, "LampPost")


def cup():
    """Santa's begging cup."""
    parts = [
        add("cone", "Newspaper", loc=(0, 0, 0.07), v=8, r1=0.05, r2=0.065, d=0.14),
        add("cyl", "SantaRed", loc=(0, 0, 0.07), v=8, r=0.059, d=0.04),
        add("ico", "Gold", loc=(0.01, 0, 0.13), sub=1, r=0.02),
    ]
    join(parts, "Cup")


def mitten():
    """A lost red knitted mitten, for a townsfolk favour."""
    parts = [
        add("sphere", "SantaRed", loc=(0, 0, 0.07), seg=8, rings=5, r=0.13, scale=(1, 0.75, 0.5)),
        add("ico", "SantaRed", loc=(0.12, -0.05, 0.06), sub=1, r=0.05, scale=(1, 0.8, 0.7)),  # thumb
        add("cyl", "Fur", loc=(-0.13, 0, 0.06), rot=(0, 90, 0), v=8, r=0.07, d=0.06, scale=(1, 1, 1)),
        add("cube", "Fur", loc=(0.01, 0, 0.13), scale=(0.16, 0.02, 0.01)),
    ]
    join(parts, "Mitten")


def cat():
    """A round orange cat, sitting, tail curled. Faces -Y."""
    parts = [
        add("sphere", "Cat", loc=(0, 0, 0.14), seg=9, rings=6, r=0.15, scale=(0.9, 1.1, 1)),
        add("sphere", "Cat", loc=(0, -0.08, 0.32), seg=9, rings=6, r=0.11),
        add("cone", "Cat", loc=(-0.06, -0.07, 0.42), rot=(0, -15, 0), v=4, r1=0.04, r2=0, d=0.08),
        add("cone", "Cat", loc=(0.06, -0.07, 0.42), rot=(0, 15, 0), v=4, r1=0.04, r2=0, d=0.08),
        add("ico", "Black", loc=(-0.04, -0.18, 0.34), sub=1, r=0.018),
        add("ico", "Black", loc=(0.04, -0.18, 0.34), sub=1, r=0.018),
        add("ico", "Cheek", loc=(0, -0.19, 0.31), sub=1, r=0.015),
        add("ico", "Fur", loc=(0, -0.13, 0.19), sub=1, r=0.06, scale=(1, 0.6, 1.2)),  # white chest
        add("torus", "Cat", loc=(0.05, 0.1, 0.05), rot=(0, 0, 30), R=0.12, r=0.03, seg=10, mseg=4),  # tail
    ]
    for x in (-0.05, 0.05):
        parts.append(add("ico", "Fur", loc=(x, -0.13, 0.03), sub=1, r=0.035))  # white paws
    for i in range(3):
        parts.append(add("cube", "CatDark", loc=(0, 0.02 - i * 0.05, 0.27), scale=(0.17, 0.02, 0.015)))
    join(parts, "Cat")


# --------------------------------------------------------------------------- planet

PLANET_RADIUS = 40.0


def planet():
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=PLANET_RADIUS)
    o = bpy.context.active_object
    o.name = o.data.name = "Planet"
    mats = ["Snow", "Snow2", "Snow3", "Grass", "Ice"]
    for m in mats:
        o.data.materials.append(material(m))
    for v in o.data.vertices:
        n = v.co.normalized()
        h = noise.noise(n * 2.6) * 0.9 + noise.noise(n * 6.0) * 0.25
        v.co = n * (PLANET_RADIUS + h)
    for p in o.data.polygons:
        c = p.center.normalized()
        g = noise.noise(c * 2.7 + Vector((3.1, 1.7, 0.4)))
        ice = noise.noise(c * 3.3 + Vector((9.0, 2.0, 5.0)))
        if g > 0.35:
            p.material_index = 3
        elif ice > 0.45:
            p.material_index = 4
        else:
            p.material_index = random.choice((0, 0, 1, 2))


# --------------------------------------------------------------------------- village odd jobs

def job_sign():
    """A wooden signpost for a village odd job; the board (SignBoard) is recoloured per job."""
    parts = [
        add("cyl", "WoodDark", loc=(-0.45, 0, 0.75), v=5, r=0.05, d=1.5),
        add("cyl", "WoodDark", loc=(0.45, 0, 0.75), v=5, r=0.05, d=1.5),
        add("cube", "SignBoard", loc=(0, -0.02, 1.25), scale=(1.15, 0.08, 0.55)),
        add("cube", "WoodDark", loc=(0, -0.02, 1.55), scale=(1.25, 0.12, 0.06)),
        add("cube", "Snow", loc=(0, -0.02, 1.6), scale=(1.2, 0.14, 0.05)),
        add("cube", "Black", loc=(0, -0.07, 1.3), scale=(0.7, 0.01, 0.05)),  # scribbled "HELP WANTED"
        add("cube", "Black", loc=(0, -0.07, 1.17), scale=(0.5, 0.01, 0.05)),
    ]
    join(parts, "JobSign")


def wrap_shed():
    """An open-fronted wrapping shed: a belt with boxes, rolls of paper, a grumpy clock."""
    parts = [
        add("cube", "Wood", loc=(0, 0.9, 1.1), scale=(3.2, 0.12, 2.2)),  # back wall
        add("cube", "Wood", loc=(-1.55, 0.2, 1.1), scale=(0.12, 1.5, 2.2)),
        add("cube", "Wood", loc=(1.55, 0.2, 1.1), scale=(0.12, 1.5, 2.2)),
        add("cube", "Roof", loc=(0, 0.15, 2.3), rot=(-8, 0, 0), scale=(3.5, 1.9, 0.12)),
        add("cube", "Snow", loc=(0, 0.15, 2.4), rot=(-8, 0, 0), scale=(3.4, 1.8, 0.06)),
        add("cube", "Belt", loc=(0, 0.25, 0.75), scale=(2.8, 0.6, 0.08)),  # conveyor
        add("cube", "MetalDark", loc=(0, 0.25, 0.4), scale=(2.8, 0.5, 0.7)),
        add("cyl", "Metal", loc=(0, 0.25, 2.0), rot=(90, 0, 0), v=10, r=0.18, d=0.05),  # clock
        add("cube", "Black", loc=(0.05, 0.22, 2.02), rot=(0, 30, 0), scale=(0.02, 0.01, 0.13)),
        add("cube", "Snow", loc=(0, 0.2, 0.04), scale=(3.6, 2.0, 0.08)),
    ]
    # Unwrapped boxes on the belt, wrapped ones stacked at the end.
    for i, x in enumerate((-1.0, -0.3, 0.4)):
        parts.append(add("cube", "Cardboard", loc=(x, 0.25, 0.92), rot=(0, 0, 12 * i), scale=(0.3, 0.3, 0.26)))
    for i, (x, z, m) in enumerate(((1.15, 0.92, "PaperRed"), (1.2, 1.2, "PaperGreen"), (1.1, 1.46, "PaperBlue"))):
        parts.append(add("cube", m, loc=(x, 0.3, z), rot=(0, 0, 15 * i), scale=(0.3, 0.3, 0.26)))
        parts.append(add("cube", "Ribbon", loc=(x, 0.3, z), rot=(0, 0, 15 * i), scale=(0.07, 0.32, 0.27)))
    # Paper rolls leaning on the wall.
    for i, m in enumerate(("PaperRed", "PaperGreen", "PaperBlue")):
        parts.append(add("cyl", m, loc=(-1.25 + i * 0.16, 0.7, 0.6), rot=(8, 0, 0), v=8, r=0.07, d=1.2))
    join(parts, "WrapShed")


def ice_pond():
    """A frozen pond with a fishing hole, a stool and a bucket."""
    parts = [
        add("cyl", "Snow2", loc=(0, 0, 0.03), v=16, r=2.8, d=0.08),
        add("cyl", "Ice", loc=(0, 0, 0.07), v=16, r=2.5, d=0.04),
        add("cyl", "Hole", loc=(0, -0.2, 0.09), v=10, r=0.32, d=0.02),
        add("torus", "Snow", loc=(0, -0.2, 0.1), R=0.36, r=0.06, seg=10, mseg=4),
        # Stool and bucket at the edge, facing the hole (-Y).
        add("cyl", "Wood", loc=(0, 1.55, 0.42), v=8, r=0.22, d=0.06),
        add("cyl", "WoodDark", loc=(0.12, 1.55, 0.2), v=4, r=0.025, d=0.42),
        add("cyl", "WoodDark", loc=(-0.12, 1.55, 0.2), v=4, r=0.025, d=0.42),
        add("cyl", "WoodDark", loc=(0, 1.67, 0.2), v=4, r=0.025, d=0.42),
        add("cyl", "Metal", loc=(0.55, 1.45, 0.17), v=8, r=0.15, d=0.3),
        add("cyl", "Hole", loc=(0.55, 1.45, 0.31), v=8, r=0.13, d=0.02),
    ]
    for a in range(0, 360, 40):
        r = 2.55 + random.uniform(-0.1, 0.1)
        parts.append(add("ico", "Snow", loc=(math.cos(math.radians(a)) * r, math.sin(math.radians(a)) * r, 0.1), sub=1, r=0.2, jitter=0.04))
    join(parts, "IcePond")


def fishing_rod():
    """Held at the origin (Santa's hands), pointing forward (-Y) and up; the bobber hangs LINE below the tip."""
    tip = Vector((0, -1.6, 0.45))
    LINE = 0.97
    rod = add("cyl", "WoodDark", loc=tuple(tip * 0.5), rot=(-math.degrees(math.atan2(tip.z, -tip.y)) + 90, 0, 0), v=5, r=0.018, d=tip.length)
    reel = add("cyl", "Metal", loc=(0.04, -0.2, 0.08), rot=(0, 90, 0), v=8, r=0.05, d=0.04)
    line = add("cyl", "Fur", loc=(0, tip.y, tip.z - LINE / 2), v=4, r=0.004, d=LINE)
    join([rod, reel, line], "FishingRod")
    bob = [add("sphere", "SantaRed", loc=(0, tip.y, tip.z - LINE), seg=8, rings=4, r=0.045),
           add("sphere", "Fur", loc=(0, tip.y, tip.z - LINE + 0.02), seg=8, rings=4, r=0.046, scale=(1, 1, 0.45))]
    bobber = join(bob, "Bobber", pivot=(0, tip.y, tip.z - LINE))
    bobber.parent = bpy.data.objects["FishingRod"]  # the rod sits at the origin, so the bobber keeps its place
    bobber.matrix_parent_inverse = Matrix.Identity(4)


def poster():
    """A LOST CAT poster, flat against a lamppost (faces -Y)."""
    parts = [
        add("cube", "Poster", loc=(0, 0, 0), scale=(0.34, 0.01, 0.44)),
        add("cube", "SantaRed", loc=(0, -0.008, 0.15), scale=(0.26, 0.004, 0.07)),  # LOST
        add("sphere", "Cat", loc=(0, -0.01, -0.02), seg=8, rings=4, r=0.08, scale=(1, 0.1, 0.8)),
        add("cone", "Cat", loc=(-0.05, -0.01, 0.06), rot=(90, 0, 0), v=3, r1=0.03, r2=0, d=0.01, scale=(1, 1, 1)),
        add("cube", "Black", loc=(0, -0.008, -0.15), scale=(0.24, 0.004, 0.03)),
        add("cube", "Black", loc=(0, -0.008, -0.19), scale=(0.18, 0.004, 0.02)),
        add("cube", "Metal", loc=(0, -0.012, 0.21), scale=(0.04, 0.006, 0.015)),  # staple
    ]
    join(parts, "Poster")


def litter_paper():
    join([add("ico", "Newspaper", loc=(0, 0, 0.07), sub=1, r=0.09, jitter=0.03)], "LitterPaper")


def litter_peel():
    parts = [add("sphere", "Peel", loc=(0, 0, 0.03), seg=8, rings=4, r=0.06, scale=(1, 1, 0.5))]
    for a in (0, 120, 240):
        parts.append(add("cube", "Peel", loc=(math.cos(math.radians(a)) * 0.09, math.sin(math.radians(a)) * 0.09, 0.015),
                         rot=(0, 0, a), scale=(0.14, 0.05, 0.015)))
    join(parts, "LitterPeel")


def litter_wrapper():
    parts = [add("cube", "Wrapper", loc=(0, 0, 0.02), rot=(0, 0, 25), scale=(0.18, 0.08, 0.03), jitter=0.01),
             add("cube", "Fur", loc=(0.02, 0, 0.037), rot=(0, 0, 25), scale=(0.06, 0.085, 0.004))]
    join(parts, "LitterWrapper")



MODELS = {
    "planet": planet,
    "santa": santa,
    "santa_hat": santa_hat,
    "elf": elf,
    "poker_table": poker_table,
    "clothes_pile": clothes_pile,
    "reindeer": reindeer,
    "sleigh": sleigh,
    "sleeping_bag": sleeping_bag,
    "box_bed": box_bed,
    "campfire": campfire,
    "sticks": sticks,
    "present": present,
    "bin": trash_bin,
    "tree": pine_tree,
    "rock": rock,
    "bush": bush,
    "snowman": snowman,
    "house": house,
    "cabin": cabin,
    "pawn_shop": pawn_shop,
    "depot": depot,
    "food_stand": food_stand,
    "can": can,
    "mitten": mitten,
    "cat": cat,
    "townsfolk": townsfolk,
    "recycler": recycler,
    "bench": bench,
    "lamp_post": lamp_post,
    "cup": cup,
    "job_sign": job_sign,
    "wrap_shed": wrap_shed,
    "ice_pond": ice_pond,
    "fishing_rod": fishing_rod,
    "poster": poster,
    "litter_paper": litter_paper,
    "litter_peel": litter_peel,
    "litter_wrapper": litter_wrapper,
    "snow_drift": snow_drift,
    "soggy_flaps": soggy_flaps,
}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    names = argv or list(MODELS)
    for name in names:
        reset()
        MODELS[name]()
        export(name)


if __name__ == "__main__":
    main()
