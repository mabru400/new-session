# the paw's clear pixels take the nearest fur colour, so no light edge shows
import numpy as np
from PIL import Image
from scipy import ndimage as nd
p='assets/tex/paw.png'; a=np.array(Image.open(p).convert('RGBA')); m=a[...,3]<200
i=nd.distance_transform_edt(m,return_distances=False,return_indices=True); a[...,:3]=a[...,:3][i[0],i[1]]; Image.fromarray(a).save(p)
